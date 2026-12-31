// Runs students' Python in a web worker, so an endless loop can never freeze the page.
// Pyodide (real Python, compiled for browsers) comes from a public CDN the first time it is needed.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

const HARNESS = String.raw`
import ast, builtins, importlib, io, json, os, random, re, shutil, sys, time, traceback, types

HOME = "/home/pyodide/lesson"
FILE = "<lesson>"
MAX_OUTPUT = 20000
MAX_STEPS = 400
os.makedirs(HOME, exist_ok=True)
os.chdir(HOME)
if HOME not in sys.path:
    sys.path.insert(0, HOME)
sys.dont_write_bytecode = True


class NeedInput(BaseException):
    pass


class TooMuchOutput(BaseException):
    pass


class Out(io.TextIOBase):
    def __init__(self, send):
        self.parts = []
        self.size = 0
        self.send = send
        self.last = time.time()

    def writable(self):
        return True

    def add(self, kind, text):
        if not text:
            return
        if self.parts and self.parts[-1][0] == kind:
            self.parts[-1][1] += text
        else:
            self.parts.append([kind, text])
        self.size += len(text)

    def write(self, text):
        self.add("out", str(text))
        if self.size > MAX_OUTPUT:
            raise TooMuchOutput()
        now = time.time()
        if self.send and now - self.last > 0.15:
            self.last = now
            self.send(json.dumps(self.parts))
        return len(text)


def files_now():
    found = {}
    for root, _, names in os.walk(HOME):
        for name in names:
            path = os.path.join(root, name)
            with open(path, "rb") as f:
                found[path] = f.read()
    return found


def restore(saved):
    shutil.rmtree(HOME, ignore_errors=True)
    os.makedirs(HOME, exist_ok=True)
    os.chdir(HOME)
    for path, data in saved.items():
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(data)


def forget_modules():
    for name, mod in list(sys.modules.items()):
        if (getattr(mod, "__file__", None) or "").startswith(HOME):
            del sys.modules[name]
    importlib.invalidate_caches()


def show(value):
    d = getattr(value, "__dict__", None)
    if type(value).__module__ == "__main__" and isinstance(d, dict):
        text = type(value).__name__ + "(" + ", ".join(f"{k}={v!r}" for k, v in d.items()) + ")"
    else:
        try:
            text = repr(value)
        except Exception:
            text = "?"
    return text if len(text) <= 90 else text[:87] + "..."


HIDDEN = (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, types.MethodType, type)


def boxes(frame):
    return [
        [k, show(v)]
        for k, v in list(frame.f_locals.items())
        if not k.startswith("_") and k != "." and not isinstance(v, HIDDEN)
    ]


def set_values(tree, values):
    left = dict(values)
    for node in tree.body:
        if not isinstance(node, ast.Assign) or len(node.targets) != 1:
            continue
        target = node.targets[0]
        if isinstance(target, ast.Name) and target.id in left:
            node.value = ast.parse(left.pop(target.id), mode="eval").body
        elif isinstance(target, ast.Tuple) and isinstance(node.value, ast.Tuple):
            for i, t in enumerate(target.elts):
                if isinstance(t, ast.Name) and t.id in left and i < len(node.value.elts):
                    node.value.elts[i] = ast.parse(left.pop(t.id), mode="eval").body
    ast.fix_missing_locations(tree)
    return list(left)


def error_info(e, code):
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno
        text = type(e).__name__ + ": " + str(e.msg)
    else:
        for f in traceback.extract_tb(e.__traceback__):
            if f.filename == FILE:
                line = f.lineno
        text = list(traceback.TracebackException.from_exception(e).format_exception_only())[-1].strip()
    rows = code.split("\n")
    source = rows[line - 1].strip() if line and 0 < line <= len(rows) else ""
    missing = getattr(e, "filename", None) if isinstance(e, FileNotFoundError) else getattr(e, "name", None) + ".py" if isinstance(e, ModuleNotFoundError) else None
    return {"type": type(e).__name__, "text": text, "line": line, "source": source, "missing": str(missing) if missing else None}


def execute(code, inputs, seed, trace=False, values=None, send=None):
    out = Out(send)
    given = list(inputs)
    res = {"status": "ok", "prompt": "", "error": None, "steps": None, "unset": []}
    steps = []

    def fake_input(prompt=""):
        out.add("prompt", str(prompt))
        if not given:
            res["prompt"] = str(prompt)
            raise NeedInput()
        text = given.pop(0)
        out.add("in", text + "\n")
        return text

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != FILE:
            return None
        if event == "line" and len(steps) < MAX_STEPS:
            name = frame.f_code.co_name
            steps.append({"line": frame.f_lineno, "fn": "" if name == "<module>" else name, "vars": boxes(frame), "out": out.size})
        return tracer

    space = {"__name__": "__main__", "__builtins__": builtins}
    # Classes and pickled names look their module up here
    main = types.ModuleType("__main__")
    main.__dict__.update(space)
    space = main.__dict__
    keep = (builtins.input, sys.stdout, sys.stderr, sys.modules.get("__main__"))
    forget_modules()
    random.seed(seed)
    builtins.input, sys.stdout, sys.stderr = fake_input, out, out
    sys.modules["__main__"] = main
    try:
        tree = ast.parse(code, FILE)
        if values:
            res["unset"] = set_values(tree, values)
        program = compile(tree, FILE, "exec")
        if trace:
            sys.settrace(tracer)
        try:
            exec(program, space)
        finally:
            sys.settrace(None)
    except NeedInput:
        res["status"] = "input"
    except TooMuchOutput:
        res["status"] = "limit"
    except SystemExit:
        pass
    except BaseException as e:
        res["status"] = "error"
        res["error"] = error_info(e, code)
    finally:
        builtins.input, sys.stdout, sys.stderr = keep[0], keep[1], keep[2]
        if keep[3] is not None:
            sys.modules["__main__"] = keep[3]
    if trace:
        full = len(steps) >= MAX_STEPS
        if res["status"] == "ok" and not full:
            steps.append({"line": None, "fn": "", "vars": boxes(types.SimpleNamespace(f_locals=space)), "out": out.size})
        res["steps"] = steps
        res["cut"] = full
    res["parts"] = out.parts
    return res, space


def make(name, makers):
    # In lesson order: one example may create the file and a later one add to it
    for m in makers:
        if name in m["files"]:
            execute(m["code"], [], 1)
    return os.path.exists(name)


def with_setup(code, makers, attempt):
    """Runs attempt(). If a file or module from an earlier example is missing, makes it and tries again."""
    made = []
    # Adding to a missing file isn't an error in Python, but the lesson expects the earlier lines to be there
    for name in re.findall(r"""open\(["']([\w.-]+)["'],\s*["']a["']""", code):
        if not os.path.exists(name) and make(name, makers):
            made.append(name)
    res, space = attempt()
    for _ in range(4):
        e = res["error"]
        name = os.path.basename(e["missing"]) if e and e["missing"] else None
        if not name or name in made or not make(name, makers):
            break
        made.append(name)
        res, space = attempt()
    if made and res["status"] != "error":
        res["note"] = made
    return res, space


before_run = None


def run(raw, send):
    global before_run
    m = json.loads(raw)
    # A program that asks for input runs again from the top with each new answer, so put its files back first
    if m["inputs"] and before_run is not None:
        restore(before_run)
    else:
        before_run = files_now()
    res, _ = with_setup(m["code"], m["makers"], lambda: execute(m["code"], m["inputs"], m["seed"], m["trace"], None, send))
    return json.dumps(res)


def check(raw):
    m = json.loads(raw)
    saved = files_now()
    results = []
    try:
        for test in m["tests"]:
            restore({os.path.join(HOME, k): v.encode() for k, v in (test.get("files") or {}).items()})
            res, space = with_setup(
                m["code"], m["makers"], lambda: execute(m["code"], test.get("in") or [], 7, False, test.get("set"))
            )
            res["calls"] = []
            if res["status"] == "ok" and (test.get("after") or test.get("calls")):
                out = Out(None)
                keep = sys.stdout
                sys.stdout = out
                try:
                    if test.get("after"):
                        exec(compile(test["after"], "<check>", "exec"), space)
                    for call in test.get("calls") or []:
                        got = eval(compile(call[0], "<check>", "eval"), space)
                        want = eval(call[1], space)
                        same = got == want or (isinstance(got, float) and isinstance(want, (int, float)) and abs(got - want) < 0.01)
                        res["calls"].append({"ok": bool(same), "got": show(got)})
                except BaseException as e:
                    res["calls"].append({"ok": False, "got": traceback.format_exception_only(e)[-1].strip(), "failed": True})
                finally:
                    sys.stdout = keep
                res["parts"] += out.parts
            results.append(res)
    finally:
        restore(saved)
    return json.dumps(results)
`;

const ready = (async () => {
  const py = await loadPyodide();
  const space = py.globals.get("dict")();
  py.runPython(HARNESS, { globals: space });
  return { run: space.get("run"), check: space.get("check") };
})();
ready.then(
  () => postMessage({ type: "ready" }),
  (e) => postMessage({ type: "failed", message: String(e) })
);

onmessage = async ({ data }) => {
  const { id, kind, payload } = data;
  const api = await ready;
  postMessage({ type: "started", id });
  try {
    const raw =
      kind === "check"
        ? api.check(JSON.stringify(payload))
        : api.run(JSON.stringify(payload), (parts) => postMessage({ type: "output", id, parts: JSON.parse(parts) }));
    postMessage({ type: "done", id, result: JSON.parse(raw) });
  } catch (e) {
    postMessage({ type: "crashed", id, message: String(e) });
  }
};
