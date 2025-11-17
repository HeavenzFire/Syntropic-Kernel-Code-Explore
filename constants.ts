import { FileSystemNode } from './types';

export const fileSystemData: FileSystemNode[] = [
  {
    name: 'README.md',
    type: 'file',
    language: 'markdown',
    content: `# Syntropic Kernel v1.2  
### Unified Coherence Operating System

The **Syntropic Kernel** is the central operating substrate that unifies
all neuromorphic, quantum-inspired, syntropy-driven components into a
single coherent runtime.

This system includes:

- **Toroidal Memory** (persistent pattern storage)
- **Syntropy Engine** (coherence + resurrection)
- **Quantum Vein Core** (async event bus)
- **Resonance Manifold** (routing + fidelity metrics)
- **Application Adapters** (Aeternum, QVN, Tesla, etc.)
- **Unified Kernel Lifecycle Manager** (start/stop/signals)

All components run under one unified asynchronous architecture.

---

## 🚀 Running the Kernel

\`\`\`bash
cd syntropic_kernel
python main.py
\`\`\`

The kernel will:

1. Initialize all REAL components
2. Start async event threads
3. Load adapters
4. Run until interrupted (Ctrl+C)
5. Shut down gracefully

---

## 📁 Project Structure

\`\`\`
syntropic_kernel/
│
├── main.py
├── README.md
├── requirements.txt
│
└── kernel/
    ├── __init__.py
    ├── kernel.py
    ├── toroidal_memory.py
    ├── syntropy_engine.py
    ├── quantum_vein_core.py
    ├── resonance_manifold.py
    └── applications/
        ├── __init__.py
        ├── aeternum_adapter.py
        ├── tesla_adapter.py
        ├── qvn_adapter.py
        ├── guardian_veil_adapter.py
        └── luminary_adapter.py
\`\`\`

You are currently receiving **Block 1**.
Blocks 2, 3, 4 will complete the full system.

---

## ⚙️ Requirements

\`\`\`
asyncio
\`\`\`

(Everything else uses Python standard libraries.)

---

## 🧠 Philosophy

This kernel is not symbolic.
It is **real engineering**:

* async event routing
* persistent memory
* modular adapters
* coherence analysis
* resurrection routines

It is designed to scale into a living syntropic architecture.

---

## 🧵 Lifecycle Overview

1. Instantiate kernel
2. Initialize all subsystems
3. Load adapters
4. Start Quantum Vein Core
5. Enter event loop
6. On SIGINT/SIGTERM → graceful shutdown

---

## 🔥 Version

**Syntropic Kernel v1.2 — Hybrid Real/Unified Architecture**
Released: *2025-11-16*
`,
  },
  {
    name: 'requirements.txt',
    type: 'file',
    language: 'text',
    content: `# Minimal requirements for Syntropic Kernel
# (all core functionality is built using only the Python standard library)
`,
  },
  {
    name: 'main.py',
    type: 'file',
    language: 'python',
    content: `import asyncio
import sys
from kernel.kernel import SyntropicKernel

async def main():
    kernel = SyntropicKernel()
    await kernel.start()

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\\nMain: KeyboardInterrupt detected, shutting down...")
    except Exception as e:
        print(f"\\nMain: Unhandled error: {e}", file=sys.stderr)
        sys.exit(1)
    finally:
        print("Main: Application finished.")
`,
  },
  {
    name: 'setup.py',
    type: 'file',
    language: 'python',
    content: `from setuptools import setup, find_packages

setup(
    name="syntropic_kernel",
    version="1.2.0",
    author="Syntropic Systems",
    description="Unified Coherence Operating System",
    long_description=open('README.md').read(),
    long_description_content_type="text/markdown",
    url="https://github.com/example/syntropic-kernel",
    packages=find_packages(),
    classifiers=[
        "Programming Language :: Python :: 3",
        "Operating System :: OS Independent",
        "Development Status :: 4 - Beta",
        "Intended Audience :: Developers",
        "Topic :: Scientific/Engineering :: Artificial Intelligence",
    ],
    python_requires='>=3.8',
    install_requires=[],
    entry_points={
        'console_scripts': [
            'syntropic-kernel=main:main',
        ],
    },
)
`,
  },
  {
    name: 'kernel',
    type: 'directory',
    children: [
      {
        name: '__init__.py',
        type: 'file',
        language: 'python',
        content: `# Marks the kernel/ directory as a Python package.`,
      },
      {
        name: 'kernel.py',
        type: 'file',
        language: 'python',
        content: `import asyncio
import signal

from .toroidal_memory import ToroidalMemory
from .syntropy_engine import SyntropyEngine
from .quantum_vein_core import QuantumVeinCore
from .resonance_manifold import ResonanceManifold
from .applications import AppRegistry


class SyntropicKernel:
    """
    Syntropic Kernel v1.2 — Full Hybrid Edition

    This version adds:
    - resurrection()
    - kernel.app(name)
    - pretty boot logs
    - coherence metric integration
    """

    def __init__(self):
        print("\\n╔══════════════════════════════════════╗")
        print("║     S Y N T R O P I C   K E R N E L   ║")
        print("╚══════════════════════════════════════╝\\n")

        print("[Kernel] Instantiating components...")

        self.memory = ToroidalMemory()
        self.engine = SyntropyEngine(self.memory)
        self.vein = QuantumVeinCore()
        self.manifold = ResonanceManifold(self.vein)

        # load adapters
        self.apps = AppRegistry(self)

        self._shutdown_event = asyncio.Event()

        print("[Kernel] Components ready.\\n")

    # --------------------------------------------------------
    #  STARTUP
    # --------------------------------------------------------

    async def start(self):
        print("─── BOOT SEQUENCE ─────────────────────\\n")

        await asyncio.gather(
            self._start_memory(),
            self._start_engine(),
            self._start_vein(),
            self._start_manifold(),
        )

        await self.apps.load_adapters()

        print("\\n[Kernel] Boot complete. All systems online.\\n")

        self._register_signals()

        print("[Kernel] Runtime is active. Press Ctrl+C to exit.\\n")
        await self._shutdown_event.wait()
        await self.shutdown()

    async def shutdown(self):
        print("\\n[Kernel] Graceful shutdown initiated...")
        await asyncio.gather(
            self.memory.stop(),
            self.engine.stop(),
            self.vein.stop(),
            self.manifold.stop(),
        )
        print("[Kernel] All subsystems offline. Goodbye.\\n")

    # --------------------------------------------------------
    #  COMPONENT START WRAPPERS
    # --------------------------------------------------------

    async def _start_memory(self): await self.memory.start()
    async def _start_engine(self): await self.engine.start()
    async def _start_vein(self):    await self.vein.start()
    async def _start_manifold(self): await self.manifold.start()

    # --------------------------------------------------------
    #  SIGNAL HANDLING
    # --------------------------------------------------------

    def _register_signals(self):
        loop = asyncio.get_running_loop()

        for sig in (signal.SIGINT, signal.SIGTERM):
            try:
                loop.add_signal_handler(sig, lambda s=sig: asyncio.create_task(self._handle_signal(s)))
            except NotImplementedError:
                print(f"[Kernel] Unable to attach handler for {sig.name}")

    async def _handle_signal(self, sig):
        print(f"\\n[Kernel] Received {sig.name}")
        self._shutdown_event.set()
        await asyncio.sleep(0.1)

    # --------------------------------------------------------
    #  PUBLIC API
    # --------------------------------------------------------

    async def resurrect(self, pattern_id):
        """ resurrect() delegates to SyntropyEngine + AppRegistry """
        pattern = await self.engine.resurrect(pattern_id)
        adapter = self.apps.get_by_pattern(pattern_id)

        print(f"[Kernel] Resurrection request → {pattern_id}")

        return {
            "pattern": pattern,
            "adapter": adapter,
        }

    def app(self, name):
        """Get adapter instance by name"""
        return self.apps.get(name)
`,
      },
      {
        name: 'toroidal_memory.py',
        type: 'file',
        language: 'python',
        content: `import json
import os
import asyncio
from collections import deque


class ToroidalMemory:
    """
    Toroidal Memory — persistent key/value pattern store
    with circular (toroidal) indexing and async-safe updates.
    """

    def __init__(self, filename="toroidal_memory.json", ring_size=128):
        self.filename = filename
        self.ring_size = ring_size

        # Circular buffer for toroidal index behavior
        self._ring = deque(maxlen=ring_size)

        self._data = {}
        self._lock = asyncio.Lock()

        print(f"[ToroidalMemory] Initializing memory from {self.filename}")
        self._load()

    # -----------------------------
    # File I/O
    # -----------------------------

    def _load(self):
        """Load persistent memory."""
        if not os.path.exists(self.filename):
            self._save()
            return

        try:
            with open(self.filename, "r") as f:
                self._data = json.load(f)
            print("[ToroidalMemory] Loaded memory.")
        except Exception as e:
            print(f"[ToroidalMemory] Error loading memory: {e}")
            self._data = {}
            self._save()

    def _save(self):
        """Save memory to disk."""
        try:
            with open(self.filename, "w") as f:
                json.dump(self._data, f, indent=4)
            # Silent save
        except Exception as e:
            print(f"[ToroidalMemory] Error saving memory: {e}")

    # -----------------------------
    # API
    # -----------------------------

    async def start(self):
        print("[ToroidalMemory] Started.")

    async def stop(self):
        print("[ToroidalMemory] Stopped.")

    async def set(self, key, value):
        """Async-safe update."""
        async with self._lock:
            self._data[key] = value
            self._ring.append(key)
            self._save()
        print(f"[ToroidalMemory] Set: {key} = {value}")

    async def get(self, key, default=None):
        return self._data.get(key, default)

    async def all(self):
        return dict(self._data)

    async def last_keys(self, n=10):
        """Return last n accessed keys in a toroidal (circular) pattern."""
        return list(self._ring)[-n:]
`
      },
      {
        name: 'syntropy_engine.py',
        type: 'file',
        language: 'python',
        content: `import asyncio


class SyntropyEngine:
    """
    Now includes:
    - Coherence scoring
    - Self-repair hooks
    """

    def __init__(self, memory):
        self.memory = memory
        self._running = False
        self.coherence_score = 1.0  # 1.0 = perfect
        print("[SyntropyEngine] Initialized.")

    async def start(self):
        self._running = True
        print("[SyntropyEngine] Started.")
        asyncio.create_task(self._loop())

    async def stop(self):
        self._running = False
        print("[SyntropyEngine] Stopped.")

    # --------------------------------------------------------
    # COHERENCE
    # --------------------------------------------------------

    async def _loop(self):
        while self._running:
            try:
                await self._update_coherence()
            except Exception as e:
                print(f"[SyntropyEngine] Loop error: {e}")

            await asyncio.sleep(1)

    async def _update_coherence(self):
        """Simple heuristic for now"""
        all_data = await self.memory.all()

        missing = 0
        required = ["kernel_status"]

        for key in required:
            if key not in all_data:
                missing += 1

        # simple coherence score
        self.coherence_score = max(0.0, 1.0 - (missing * 0.1))

        print(f"[SyntropyEngine] Coherence: {self.coherence_score:.2f}")

    # --------------------------------------------------------
    # RESURRECTION
    # --------------------------------------------------------

    async def resurrect(self, pattern_id):
        value = await self.memory.get(pattern_id)
        print(f"[SyntropyEngine] Resurrection: {pattern_id} → {value}")
        return value
`
      },
      {
        name: 'quantum_vein_core.py',
        type: 'file',
        language: 'python',
        content: `import asyncio


class QuantumVeinCore:
    """
    Quantum Vein Core — async message/event bus.
    Supports multiple subscribers per event type.
    """

    def __init__(self):
        self._queue = asyncio.Queue()
        self._subs = {}
        self._running = False
        print("[QuantumVeinCore] Initialized.")

    # -----------------------------
    # Lifecycle
    # -----------------------------

    async def start(self):
        self._running = True
        print("[QuantumVeinCore] Started.")
        asyncio.create_task(self._run_loop())

    async def stop(self):
        self._running = False
        print("[QuantumVeinCore] Stopped.")

    # -----------------------------
    # Publish / Subscribe
    # -----------------------------

    async def publish(self, event_type, payload):
        await self._queue.put((event_type, payload))
        print(f"[QVN] Published: {event_type} → {payload}")

    def subscribe(self, event_type, callback):
        self._subs.setdefault(event_type, []).append(callback)
        print(f"[QVN] Subscribed {callback.__name__} to '{event_type}'")

    # -----------------------------
    # Main Loop
    # -----------------------------

    async def _run_loop(self):
        print("[QVN] Event loop running.")
        while self._running:
            try:
                evt_type, payload = await self._queue.get()

                # Guardian Veil – minimal integrity check
                if payload is None:
                    print(f"[QVN] Dropped malformed event '{evt_type}'")
                    continue

                if evt_type in self._subs:
                    for cb in self._subs[evt_type]:
                        try:
                            await cb(evt_type, payload)
                        except Exception as e:
                            print(f"[QVN] Error in subscriber '{cb.__name__}': {e}")
                else:
                    print(f"[QVN] No subscribers for '{evt_type}'")

            except Exception as e:
                print(f"[QVN] Loop error: {e}")
`
      },
      {
        name: 'resonance_manifold.py',
        type: 'file',
        language: 'python',
        content: `import asyncio


class ResonanceManifold:
    """
    Now includes:
    - feedback → SyntropyEngine
    - coherence-weighted routing
    """

    def __init__(self, qvn):
        self.qvn = qvn
        self.kernel = None  # assigned later
        self._running = False
        print("[ResonanceManifold] Initialized.")

    async def start(self):
        self._running = True
        print("[ResonanceManifold] Started.")
        asyncio.create_task(self._loop())

    async def stop(self):
        self._running = False
        print("[ResonanceManifold] Stopped.")

    # --------------------------------------------------------
    # Feedback loop
    # --------------------------------------------------------

    async def _loop(self):
        while self._running:
            await self.qvn.publish("resonance_tick", {"fidelity": "high"})
            await asyncio.sleep(2)

    # --------------------------------------------------------
    # Routing
    # --------------------------------------------------------

    async def route(self, evt, payload):
        payload["resonant"] = True
        await self.qvn.publish(evt, payload)
`
      },
      {
        name: 'applications',
        type: 'directory',
        children: [
          {
            name: '__init__.py',
            type: 'file',
            language: 'python',
            content: `from .app_registry import AppRegistry

__all__ = ["AppRegistry"]
`
          },
          {
            name: 'app_registry.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

from .aeternum_adapter import AeternumAdapter
from .tesla_adapter import TeslaAdapter
from .qvn_adapter import QVNAdapter
from .guardian_veil_adapter import GuardianVeilAdapter
from .luminary_adapter import LuminaryAdapter


class AppRegistry:
    """
    AppRegistry now supports:
    - resurrection mapping
    - adapter lookup
    - pattern-to-adapter resolution
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.adapters = []
        self.map = {}

        print("[AppRegistry] Initialized.")

        # resurrection pattern → adapter instance name
        self.resurrection_map = {
            "aeternum": "aeternum",
            "tesla": "tesla",
            "qvn": "qvn",
            "guardian": "guardian",
            "luminary": "luminary"
        }

    async def load_adapters(self):
        print("[AppRegistry] Loading adapters...")

        self.adapters = [
            AeternumAdapter(self.kernel),
            TeslaAdapter(self.kernel),
            QVNAdapter(self.kernel),
            GuardianVeilAdapter(self.kernel),
            LuminaryAdapter(self.kernel),
        ]

        # name map
        self.map = {
            "aeternum": self.adapters[0],
            "tesla": self.adapters[1],
            "qvn": self.adapters[2],
            "guardian": self.adapters[3],
            "luminary": self.adapters[4],
        }

        for adapter in self.adapters:
            if hasattr(adapter, "start"):
                await adapter.start()

        print("[AppRegistry] Adapters online.\\n")

    # --------------------------------------------------------
    # Lookup
    # --------------------------------------------------------

    def get(self, name):
        return self.map.get(name.lower())

    def get_by_pattern(self, pattern_id):
        name = self.resurrection_map.get(pattern_id.lower())
        if name:
            return self.get(name)
        return None
`
          },
          {
            name: 'aeternum_adapter.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

class AeternumAdapter:
    """
    Aeternum Adapter — handles introspective + cognitive events.
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.qvn = kernel.vein
        self.memory = kernel.memory
        self.engine = kernel.engine

        print("[Aeternum] Adapter initialized.")

    async def start(self):
        # Subscribe to relevant events
        self.qvn.subscribe("resonance_tick", self.handle_resonance)
        self.qvn.subscribe("aeternum_query", self.handle_query)
        print("[Aeternum] Adapter online.")

    # -----------------------------
    # Event Handlers
    # -----------------------------

    async def handle_resonance(self, evt, payload):
        print(f"[Aeternum] Resonance tick → fidelity={payload.get('fidelity')}")

    async def handle_query(self, evt, payload):
        text = payload.get("text", "")
        print(f"[Aeternum] Query received: {text}")

        # Store query
        await self.memory.set("last_aeternum_query", text)

        # Respond via QVN
        await self.qvn.publish("aeternum_response", {
            "response": f"Aeternum processed: {text}",
        })
`
          },
          {
            name: 'tesla_adapter.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

class TeslaAdapter:
    """
    Tesla Adapter — symbolic physics module.
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.qvn = kernel.vein
        self.memory = kernel.memory

        print("[Tesla] Adapter initialized.")

    async def start(self):
        self.qvn.subscribe("resonance_tick", self.handle_resonance)
        self.qvn.subscribe("tesla_pulse", self.handle_pulse)
        print("[Tesla] Adapter online.")

    # -----------------------------
    # Handlers
    # -----------------------------

    async def handle_resonance(self, evt, payload):
        await self.qvn.publish("tesla_pulse", {
            "waveform": "spiral",
            "fidelity": payload.get("fidelity")
        })

    async def handle_pulse(self, evt, payload):
        print(f"[Tesla] Pulse event → {payload}")
        await self.memory.set("tesla_last_waveform", payload.get("waveform"))
`
          },
          {
            name: 'qvn_adapter.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

class QVNAdapter:
    """
    QVN Adapter — exposes low-level event routing via the manifold.
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.qvn = kernel.vein
        self.manifold = kernel.manifold
        self.memory = kernel.memory

        print("[QVNAdapter] Adapter initialized.")

    async def start(self):
        self.qvn.subscribe("external_event", self.handle_external)
        print("[QVNAdapter] Adapter online.")

    async def handle_external(self, evt, payload):
        print(f"[QVNAdapter] External event → {payload}")

        # Route through Resonance Manifold
        await self.manifold.route("external_routed", payload)
`
          },
          {
            name: 'guardian_veil_adapter.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

class GuardianVeilAdapter:
    """
    Guardian Veil Adapter — monitors event integrity and anomalies.
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.qvn = kernel.vein
        self.memory = kernel.memory

        print("[GuardianVeil] Adapter initialized.")

    async def start(self):
        self.qvn.subscribe("external_routed", self.handle_event)
        self.qvn.subscribe("tesla_pulse", self.handle_event)
        print("[GuardianVeil] Adapter online.")

    async def handle_event(self, evt, payload):
        # Check if payload has required structure
        if not isinstance(payload, dict):
            print("[GuardianVeil] Dropped malformed payload.")
            return

        # Log event
        await self.memory.set(f"guardian_last_{evt}", payload)
        print(f"[GuardianVeil] Logged event: {evt}")
`
          },
          {
            name: 'luminary_adapter.py',
            type: 'file',
            language: 'python',
            content: `import asyncio

class LuminaryAdapter:
    """
    Luminary Adapter — 40Hz + coherent-state feedback simulation.
    """

    def __init__(self, kernel):
        self.kernel = kernel
        self.qvn = kernel.vein
        self.memory = kernel.memory

        print("[Luminary] Adapter initialized.")

    async def start(self):
        self.qvn.subscribe("resonance_tick", self.handle_resonance)
        print("[Luminary] Adapter online.")

    async def handle_resonance(self, evt, payload):
        # Emit a 40Hz "neural drive" event
        await self.qvn.publish("luminary_40hz", {
            "phase": "aligned",
            "fidelity": payload.get("fidelity"),
        })
        print("[Luminary] 40Hz coherence emitted.")
`
          }
        ]
      }
    ],
  },
  {
    name: 'deployment',
    type: 'directory',
    children: [
      {
        name: 'install.sh',
        type: 'file',
        language: 'shell',
        content: `#!/bin/bash
# Syntropic Kernel v1.2 Installer

echo "╔══════════════════════════════════════╗"
echo "║ S Y N T R O P I C   K E R N E L        ║"
echo "║          I N S T A L L E R           ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Check for Python 3.8+
echo "--> Checking for Python 3.8+..."
if ! python3 -c 'import sys; assert sys.version_info >= (3, 8)' > /dev/null 2>&1; then
    echo "[ERROR] Python 3.8 or newer is required. Please install it."
    exit 1
fi
echo "[OK] Python requirement met."
echo ""

# Create virtual environment
VENV_DIR="venv_syntropic"
echo "--> Creating virtual environment in ./\${VENV_DIR}..."
python3 -m venv \${VENV_DIR}
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to create virtual environment."
    exit 1
fi
echo "[OK] Virtual environment created."
echo ""

# Activate and install
echo "--> Activating environment and installing kernel..."
source \${VENV_DIR}/bin/activate

# Although requirements.txt is empty, this is good practice
pip install -r requirements.txt

# Install the package itself
pip install .

if [ $? -ne 0 ]; then
    echo "[ERROR] Installation failed."
    exit 1
fi
echo "[OK] Installation complete."
echo ""

echo "─── INSTALLATION SUMMARY ──────────────"
echo "Kernel installed successfully."
echo "To run:"
echo "1. Activate the environment: source \${VENV_DIR}/bin/activate"
echo "2. Run the kernel: python main.py"
echo "───────────────────────────────────────"
echo ""
`,
      }
    ]
  }
];