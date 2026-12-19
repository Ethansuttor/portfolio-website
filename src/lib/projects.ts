export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  aspect?: "portrait" | "landscape";
  /** Set when the slot holds a clip instead of a still. */
  video?: boolean;
  /** Still frame for a clip — used by thumbnails and before the video loads. */
  poster?: string;
};
export type TechChip = { label: string; category: string };
export type TechDetail = { label: string; detail: string };

export type Project = {
  slug: string;
  featured: boolean;
  title: string;
  tag: string;
  techStack: TechChip[];
  summary: string;
  description: string;
  technicalDetails?: TechDetail[];
  /** Long-form prose sections. Each renders only when present. */
  objective?: string;
  architecture?: string;
  iteration?: string;
  images: ProjectImage[];
  /** Omit when the code isn't public yet; the GitHub button is then hidden. */
  githubHref?: string;
  /** Set when the project has a dated build log to link out to. */
  blogHref?: string;
  /** Who did what: what I designed, what AI generated, what I checked on hardware. */
  authorship?: TechDetail[];
  /** Keep the project off the home page. It still shows on /projects. */
  hideOnHome?: boolean;
  /** <title> for the project page. 50 to 65 characters, keyword first. */
  seoTitle: string;
  /** Meta description for the project page. 140 to 160 characters. */
  seoDescription: string;
  /** Extra search terms for the TechArticle schema, on top of the tech stack. */
  keywords: string[];
  /** ISO dates for the TechArticle schema and the sitemap. Published is when
   *  the write-up first went up on the site; modified is its last real edit. */
  datePublished: string;
  dateModified: string;
};

export const allProjects: Project[] = [
  {
    slug: "custom-drone-flight-controller",
    featured: true,
    title: "Custom Drone Flight Controller PCB",
    tag: "Personal project · PCB design",
    techStack: [
      { label: "STM32F405", category: "MCU" },
      { label: "KiCad", category: "EDA" },
      { label: "Betaflight", category: "FIRMWARE" },
      { label: "Bosch BMI270", category: "IMU" },
      { label: "TPS5450", category: "POWER" },
      { label: "W25Q128JV", category: "FLASH" },
    ],
    summary:
      "An STM32F405 flight controller for a 4S quad, running Betaflight on custom targets I created (ETHANF405 for v1, IRISF405 for v2). v1 is 80 × 80 mm and flies. v2, called IRIS, is 55 × 55 mm, about 53% less board, and adds 16 MB of blackbox flash, a barometer, GPS and optical flow ports, a header for a salvaged Hubsan camera, and a 5 V buck sized for 3 A. v2 is built and running on the bench; it hasn't flown yet.",
    description:
      "A flight controller for a quad, built around an STM32F405 and running Betaflight on a custom target (ETHANF405). The ESC I paired it with (a Flycolor Raptor BLS-04) has no BEC, so the board makes its own 5 V from the pack with a TPS5450 buck. v1 had a separate LDO for the IMU, which made swapping to a Bosch BMI270 painless when the IMU I designed around went out of stock, and solder jumpers that let me bring the power tree up one stage at a time. v1 flies now, and its flight logs drove most of v2: the 2 MB flash filled in about 85 seconds, the current sensor turned out to be reading a floating ADC pin, and the 5 V rail was limited to about 1.5 A by the inductor. v2 (IRIS) fixes those, drops the board from 80 × 80 mm to 55 × 55 mm on the standard 30.5 mm pattern, and adds ports for GPS, compass, optical flow and the H501A camera so position hold can come later. v2 was built in November 2026 and came up on the first board revision after one reflow to fix the gyro. The flight controller now starts and stops the camera's SD recording and takes photos over a UART protocol I worked out from Hubsan's own firmware, and live video runs through the salvaged Hubsan VTX.",
    technicalDetails: [
      { label: "MCU", detail: "STM32F405RGT6 (168 MHz Cortex-M4 with FPU) on both boards. v2 moves motors 3 and 4 to TIM4 (PB6/PB7) to free all six U(S)ARTs; DShot and SPI DMA streams checked against Betaflight source and CubeMX before layout" },
      { label: "Power Tree", detail: "TPS5450 buck from 3S or 4S (12.6 to 16.8 V). v2 uses a 15 µH inductor rated 9 A, SS54 diodes and a 330 µF polymer output cap, sized for 3 A continuous (not yet tested on a battery), where v1's 2 A inductor limited the rail to about 1.5 A. Single AP2112K 3.3 V rail, with a ferrite bead footprint on the IMU supply" },
      { label: "IMU & Baro", detail: "Bosch BMI270 6-axis IMU near the stack centre. v2 adds a Goertek SPA06-003 barometer (DPS368 second source on the same footprint) on I2C1" },
      { label: "Blackbox", detail: "v2: Winbond W25Q128JV, 16 MB, about 11 minutes per log at 1/4 sampling and in Betaflight's stock flash table. v1 has a 2 MB GD25Q16E (wrong part ordered) that needed a driver table patch and holds about 85 seconds" },
      { label: "Expansion", detail: "JST-GH GPS and compass port in Pixhawk pin order, spare I2C port, optical flow port on USART3, 8 pin H501A camera header, AIO camera/VTX power pads, i-BUS telemetry to the FS-iA6B on UART4, ELRS pad on USART1" },
      { label: "Camera", detail: "Salvaged Hubsan H501A camera on UART5 (J1). The FC sends 0x80 frames whose payload byte 26 toggles record (bit 0) and photo (bit 1), worked out by disassembling Hubsan's camera app. Live composite video goes through the salvaged EA4001821 5.8 GHz VTX to the Hubsan remote at 5765 MHz" },
      { label: "PCB & Fab", detail: "v2: 55 × 55 mm, 4 layers (In1 solid GND, In2 3.3 V plane), black mask, 30.5 mm mounting holes. v1: 80 × 80 mm, ENIG, single-sided SMD for one hotplate reflow pass. Both mate to the BLS-04 through its 10 pin SH1.0 harness" },
    ],
    images: [
      { src: "/assets/iris-v2-board.jpg", alt: "The IRIS v2 flight controller: a square black board powered over USB-C with its green status LED lit, the IRIS eye logo in the corner and GPS, I2C, flow and camera connectors around the edges", caption: "IRIS (v2) Board" },
      { src: "/assets/drone-pcb-assembled.jpeg", alt: "Assembled STM32F405 flight controller PCB after hotplate reflow", caption: "v1 Assembled Board", aspect: "portrait" },
      {
        src: "/assets/drone-first-flight.mp4",
        alt: "The quadcopter taking off and hovering on the v1 flight controller",
        caption: "First Flight",
        aspect: "portrait",
        video: true,
        poster: "/assets/drone-first-flight-poster.jpg",
      },
      { src: "/assets/STM32.png", alt: "KiCad schematic of the STM32F405RGT6 MCU sheet: decoupling caps, 8 MHz crystal, motor timer outputs, SPI and UART nets", caption: "MCU & Core Logic" },
      {
        src: "/assets/drone-motor-spin.mp4",
        alt: "Bench test: the flight controller spins a brushless motor from FlySky transmitter throttle input",
        caption: "Motor Spin-Up Test",
        aspect: "portrait",
        video: true,
        poster: "/assets/drone-motor-spin-poster.jpg",
      },
      { src: "/assets/PCB-Back.png", alt: "Bottom copper layer of the flight controller PCB in KiCad", caption: "PCB Bottom Layer" },
      {
        src: "/assets/drone-airframe-bench.jpg",
        alt: "Flight controller board mounted to the quadcopter frame on the bench, motors and receiver wired in",
        caption: "Airframe Wiring",
        aspect: "portrait",
      },
      {
        src: "/assets/drone-airframe-assembled.jpg",
        alt: "Completed quadcopter with the custom flight controller, props and LiPo pack fitted, sitting on a tripod",
        caption: "Assembled Quadcopter",
        aspect: "portrait",
      },
      {
        src: "/assets/drone-v1-on-frame.jpg",
        alt: "The green v1 flight controller mounted on a red 3D-printed carrier plate on the quad frame, with jumper wires and a large 1000 µF capacitor soldered on",
        caption: "v1 on the Carrier Plate",
        aspect: "portrait",
      },
      {
        src: "/assets/iris-v2-render.png",
        alt: "KiCad 3D render of the IRIS v2 flight controller: square board with the STM32 in the middle and JST connectors around the edges",
        caption: "IRIS (v2) 3D Render",
      },
    ],
    authorship: [
      { label: "Designed myself", detail: "The schematics and layouts of both boards in KiCad, the power tree and the part choices. I also assembled both boards and reflowed them on a hot plate." },
      { label: "AI generated", detail: "Code for the custom Betaflight targets (ETHANF405 and IRISF405). Claude also wrote most of the Betaflight 4.5.5 camera patch and the bare-metal sensor firmware and dashboard I used on v2, and the replacement camera app was written in a session with Gemini." },
      { label: "Verified on hardware", detail: "v1 flies. On the bench the buck put out 4.98 V from a 15.58 V pack and the BMI270 came up on SPI1. v2 came up on first power except the gyro, which showed up after a reflow; GPS got a fix, and the flight controller starts and stops the camera's recording and takes photos. v2 hasn't flown yet." },
    ],
    githubHref: "https://github.com/Ethansuttor/drone_PCB",
    blogHref: "/blog/drone-flight-controller",
    seoTitle: "Custom STM32F405 Drone Flight Controller PCB | Ethan Suttor",
    seoDescription:
      "STM32F405 drone flight controller PCB designed in KiCad: TPS5450 buck power tree, BMI270 IMU, custom Betaflight targets, and IRIS, a 55 mm 4-layer v2 board.",
    keywords: ["Flight Controller", "PCB Design", "Embedded Systems", "STM32F405RGT6", "Betaflight custom target", "ETHANF405", "IRISF405", "Power Electronics", "Buck Converter", "DShot", "DMA", "4-layer PCB", "Quadcopter"],
    datePublished: "2026-07-23",
    dateModified: "2026-12-08",
  },
  {
    slug: "kicad-hot-loop-analyzer",
    featured: true,
    title: "KiCad Hot Loop and Current Path Analyzer",
    tag: "Personal project · PCB analysis tool",
    techStack: [
      { label: "KiCad 10 IPC API", category: "EDA" },
      { label: "Python", category: "LANGUAGE" },
      { label: "NumPy / SciPy", category: "NUMERICS" },
      { label: "Shapely", category: "GEOMETRY" },
      { label: "Matplotlib", category: "PLOTS" },
    ],
    summary:
      "A KiCad 10 plugin that finds the buck converters on a board, traces each switching hot loop through the input caps, and estimates its inductance and the voltage spike it causes. On my flight controller it estimates the v1 loop at about 3.2 nH and the v2 (IRIS) loop at about 2.4 nH. These are estimates, not measurements. It only reads the board and never changes it.",
    description:
      "I wanted a quick way to check the switching loops on my flight controller boards without exporting to a field solver, so this tool reads the routed board straight out of the KiCad 10 PCB editor through the IPC API. It finds the bucks (the TPS5430 and TPS5450 are built in, anything else is picked up by its SW, PH or LX pin), traces the hot loop for each input capacitor, and estimates the loop inductance from the copper, the vias and the parts. From that it gives the spike you would see at 5, 10 and 20 ns switching edges, ripple numbers including capacitor ESR, and how the switching current shares between parallel input caps. It also draws a heat map of where the switching current flows, a DC current density map that flags necked-down copper, markers for sensitive nets that run close to the switch node, and a ranked list of the worst decoupling loops. Most of the code was written with Claude; I decided what it needed to check and the results below are from running it on the two revisions of my flight controller. It hasn't been run inside a real KiCad install yet, and I treat its numbers as about 30% accurate. The inductance is estimated from the board geometry: each loop's copper is modeled as a current path over the nearest ground plane, with a partial inductance added for each via barrel and a per-part estimate from the package dimensions. None of these estimates have been validated against a measurement or a field simulation yet.",
    technicalDetails: [
      { label: "Board input", detail: "Reads tracks, zones, vias and pads from the open board over the KiCad 10 IPC API (kicad-python). It hashes the .kicad_pcb before and after a run and never writes to it." },
      { label: "Loop inductance", detail: "Image-model inductance for loops over a plane, partial inductance for via barrels, plus a per-part estimate from package geometry. A Neumann bound with no plane is reported alongside as the worst case." },
      { label: "Spike and ripple", detail: "Spike estimated as L × Ipk / t_edge at 5, 10 and 20 ns, with a live edge-time box in the HTML report. Ripple includes ESR, and current share is split across parallel input caps." },
      { label: "Current maps", detail: "Switching current field drawn as a heat map with arrows using an image-current model; DC current density solved on a mesh with an IPC-2221 neck check." },
      { label: "Zone fill", detail: "Uses its own zone filler; filled copper matched KiCad's Gerber output with 0.91 to 0.99 area overlap. Mesh results changed by about 2% between 0.15 and 0.05 mm grids." },
      { label: "Estimates on my boards (not measured)", detail: "v1: U5 loop through C5 estimated at 3.2 nH (1.58 nH board, 1.62 nH parts), 32 mm² enclosed, estimated 0.4 V spike at 10 ns. v2: U6 loop through C9 estimated at 2.4 nH (0.50 nH board, 1.93 nH parts), 20 mm² enclosed, estimated 0.8 V. Runs took 10.1 s and 5.0 s." },
    ],
    objective:
      "Get a fast, read-only answer to how good a buck's input loop is while I'm still routing, and see where the switching current actually goes, instead of guessing from the layout.",
    architecture:
      "The plugin pulls the board geometry over the IPC API, fills the zones itself, then builds a separate model for each buck and input capacitor. The inductance, spike and ripple numbers go into a table, and the current maps and markers are drawn over the board outline with Matplotlib into an HTML report. On v2 it pointed out that CURR_ADC runs 2.35 mm from the switch node (with ground on the inner layer between them), and that the worst decoupling loop on both boards is U3 pin 8 with C30: an estimated 2.5 nH on v1 and 4.8 nH on v2.",
    images: [
      { src: "/assets/hotloop/hotloop-v2-overview.png", alt: "Hot loop analyzer overview of the IRIS v2 flight controller: board outline with a switching current heat map around the buck converter and its input capacitors", caption: "IRIS v2 overview: switching current and problem markers" },
      { src: "/assets/hotloop/hotloop-v2-switching-current.png", alt: "Heat map with arrows showing switching current flowing between the buck converter, input capacitors and ground plane on the v2 board", caption: "v2 switching current field", aspect: "landscape" },
      { src: "/assets/hotloop/hotloop-v2-dc-current.png", alt: "DC current density map of the v2 power path, brighter where the copper carries more current", caption: "v2 DC current density" },
      { src: "/assets/hotloop/hotloop-v1-hot-loop-paths.png", alt: "Traced hot loop paths for each input capacitor on the v1 flight controller", caption: "v1 hot loop paths", aspect: "portrait" },
    ],
    seoTitle: "KiCad Hot Loop Analyzer: Buck Loop Inductance | Ethan Suttor",
    seoDescription:
      "A read-only KiCad 10 plugin that traces buck converter hot loops, estimates loop inductance and switching spikes, and maps switching and DC current on a board.",
    keywords: ["KiCad plugin", "Hot loop", "Loop inductance", "Buck converter layout", "Power integrity", "PCB analysis", "Python", "IPC API"],
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
  },
  {
    slug: "cmos-vlsi-physical-layout",
    featured: true,
    title: "CMOS VLSI Physical Layout & Delay Analysis",
    tag: "Class project · Integrated circuits",
    techStack: [
      { label: "Tanner L-Edit", category: "TOOL" },
      { label: "T-Spice", category: "SIM" },
      { label: "DRC/LVS", category: "VERIFY" },
      { label: "250nm Process", category: "PROCESS" },
    ],
    summary:
      "A CMOS cell library in Tanner EDA on a 250 nm process. It started with a hand-drawn inverter and ended with a 2-bit parallel adder in a pad frame, all checked with DRC and LVS.",
    description:
      "I built a CMOS cell library from scratch in Tanner EDA on a generic 250 nm process (W/L = 1.5 μm / 250 nm). Each lab added cells, starting from single-transistor layouts, and the final design reused all of them in a 2-bit parallel adder placed inside a pad frame.",
    architecture:
      "The CMOS inverter cell was laid out manually at 21.3 × 12.5 μm, confirmed with DRC, then re-generated via Schematic Driven Layout (SDL) from a T-Spice netlist export to cross-validate both flows. DC sweep produced a VTC with a switching threshold near 1.7 V, below the ideal 2.5V midpoint due to the NMOS electron mobility advantage over the matched-width PMOS. Transient simulation at 50 MHz (20ns period, 1ns rise/fall) confirmed clean inversion. Subsequent labs added NAND/NOR, transmission gate, and D flip-flop cells, all reused as subcomponents in the final design: a 2-bit parallel adder (2 FA, 8 DFF, 3 TG, 1 inverter) placed within a pad frame, with a WRITE-controlled transmission gate output buffer and synchronous CK/_CK control interface.",
    images: [
      { src: "/assets/tanner_ledit_inverter.png", alt: "CMOS inverter physical layout in Tanner L-Edit on a 250 nm process, with NMOS and PMOS diffusion, poly gate and metal", caption: "Inverter Physical Layout" },
    ],
    githubHref: "https://github.com/Ethansuttor/ECE-515-VLSI",
    seoTitle: "CMOS VLSI Physical Layout & Delay Analysis, 250 nm | Ethan Suttor",
    seoDescription:
      "CMOS VLSI project in Tanner EDA on a 250 nm process: inverter, NAND/NOR, DFF and a 2-bit parallel adder in a pad frame, verified with DRC, LVS and T-Spice.",
    keywords: ["CMOS VLSI", "Integrated Circuits", "Physical Layout", "Tanner EDA", "L-Edit", "DRC", "LVS", "Standard Cell Library", "VTC"],
    datePublished: "2026-05-17",
    dateModified: "2026-05-17",
  },
  {
    slug: "vhdl-up-down-counter-basys3",
    featured: false,
    title: "VHDL Up/Down Counter and 7-Segment Controller, Basys3",
    tag: "Class capstone · Digital design",
    techStack: [
      { label: "Artix-7 Basys3", category: "BOARD" },
      { label: "VHDL", category: "LANGUAGE" },
      { label: "Xilinx Vivado 2024.2", category: "TOOLCHAIN" },
      { label: "ILA", category: "DEBUG" },
    ],
    summary:
      "A 0 to 1000 up/down counter in VHDL on a Basys3. The debouncer, counter, BCD converter and 7‑segment driver each got their own testbench before I wired them together. The whole thing fits in 117 of the Artix-7's 20,800 slices.",
    description:
      "A 10-bit synchronous up/down counter in VHDL for the Artix-7 on a Basys3 board, built from four submodules under one top-level design. It counts from 0 to 1000, one step per press of the debounced center button (BTNC). Direction (SW13), synchronous preset from SW0–SW9 (SW14), and asynchronous reset (SW15) are all switch-controlled. The binary output is converted to four-digit BCD by a standalone converter, then displayed on the 7‑segment array via time-division multiplexing.",
    technicalDetails: [
      { label: "Debouncer", detail: "16-bit shift register clocked at 100MHz; output changes state only on all-high or all-low shift register, suppressing contact bounce on BTNC" },
      { label: "Counter", detail: "10-bit synchronous design with async reset priority, synchronous preset with overflow clamping to 1000, and up/down wraparound logic" },
      { label: "BCD Converter", detail: "Integer division and modulo on CONV_INTEGER output; results packed into 16-bit BCD vector" },
      { label: "SSD Driver", detail: "20-bit free-running counter; top 2 bits select active digit and anode; 100MHz refresh" },
      { label: "Verification", detail: "Each submodule verified with dedicated testbenches (signal assertions, waveform inspection) before top-level integration in Vivado" },
      { label: "Footprint", detail: "117 / 20,800 Artix-7 logic slices utilized post-synthesis" },
    ],
    images: [
      { src: "/assets/basys3jpg.jpg", alt: "Digilent Basys3 Artix-7 FPGA board running the counter design, its 7-segment display lit", caption: "Basys3 board", aspect: "portrait" },
      { src: "/assets/counter_schematic.png", alt: "Vivado synthesized schematic of the counter: debouncer, counter, BCD converter and 7-segment driver blocks", caption: "Synthesized Schematic" },
      { src: "/assets/counter_device_layout.png", alt: "Vivado device view of the Artix-7 showing the 117 logic slices the counter design uses", caption: "Artix-7 device layout", aspect: "portrait" },
    ],
    githubHref: "https://github.com/Ethansuttor/ECE-510-511-FPGA",
    seoTitle: "VHDL Up/Down Counter and 7-Segment Controller, Basys3",
    seoDescription:
      "FPGA digital design in VHDL on a Basys3 Artix-7: a hierarchical 0 to 1000 up/down counter with debouncer, BCD converter and 7-segment driver, each testbenched.",
    keywords: ["FPGA", "VHDL", "Digital Design", "Artix-7", "Basys3", "Vivado", "Testbench", "BCD", "Seven-Segment Display"],
    datePublished: "2026-05-17",
    dateModified: "2026-05-17",
  },
  {
    slug: "autonomous-vision-guided-robotics",
    featured: false,
    title: "Autonomous Vision-Guided Robotics Platform",
    tag: "Competition build · Autonomous robots",
    techStack: [
      { label: "C / kipr", category: "LANGUAGE" },
      { label: "PID Control", category: "ALGO" },
      { label: "OpenCV", category: "VISION" },
      { label: "MATLAB", category: "ANALYSIS" },
    ],
    summary:
      "Won first place. I wrote the C firmware for a robot that read QR codes to pick a cube color, collected those cubes from a 4×6 ft arena, and found its way home by the brightness of the floor.",
    description:
      "I wrote the C control firmware for an autonomous mobile robot on a Wallaby controller (kipr/wombat.h) with touch sensors, IR reflectance, CdS photoresistors, an E.T. distance sensor, and a USB camera.",
    architecture:
      "Labs built up through reactive, Braitenberg, and closed-loop control paradigms. Lab 3 fused touch-sensor obstacle avoidance with IR-based line following into a single behavior-priority loop. Lab 4 implemented a Braitenberg light-follower: raw CdS readings (100–4000 range) normalized to 0–100% motor power, with a meta-sensing counter that detected repetitive bump cycles within a fixed time window and injected a random escape maneuver to break the loop. Lab 5 added a PID wall-following controller using the E.T./IR sensor, with data logged to arrays and plotted in MATLAB to compare P-gain values.",
    iteration:
      "Final competition: the robot autonomously collected color-coded cubes on a 4×6 ft arena, reading QR codes at the arena corners to determine the target cube color, and used a floor luminosity gradient to identify the home zone. 2-minute autonomous collection window. 1st place finish.",
    images: [
      { src: "/assets/robot1.jpeg", alt: "Side view of the autonomous competition robot built on a KIPR Wallaby controller", caption: "Final Competition Chassis", aspect: "portrait" },
      { src: "/assets/robot2.jpeg", alt: "Front view of the autonomous robot: servo-driven arm, Logitech USB camera and 2S LiFe battery on a metal chassis", caption: "Front Assembly", aspect: "portrait" },
      { src: "/assets/robot3.jpeg", alt: "Inside the robot: control board and power distribution", caption: "Control Board & Power Distribution", aspect: "portrait" },
    ],
    githubHref: "https://github.com/Ethansuttor/ECE-565",
    seoTitle: "Autonomous Vision-Guided Robot: C Firmware & PID | Ethan Suttor",
    seoDescription:
      "First-place autonomous robot: C firmware on a KIPR Wallaby with PID wall following, Braitenberg light seeking, QR code vision for cube color and sensor fusion.",
    keywords: ["Robotics", "Embedded C", "PID Control", "Computer Vision", "OpenCV", "Sensor Fusion", "KIPR Wallaby", "Autonomous Robot"],
    datePublished: "2026-05-17",
    dateModified: "2026-05-17",
  },
  {
    slug: "paul-local-voice-assistant",
    featured: true,
    hideOnHome: true,
    title: "Paul: A Local Voice Assistant on an Old Laptop",
    tag: "Personal project · Local AI",
    techStack: [
      { label: "MiniCPM5 1B (fine-tuned)", category: "LLM" },
      { label: "Ollama", category: "SERVING" },
      { label: "SetFit", category: "ROUTER" },
      { label: "Gradium Phonon", category: "TTS" },
      { label: "Kinect v2", category: "MIC" },
      { label: "Home Assistant MCP", category: "TOOLS" },
    ],
    summary:
      "Paul is a small, slightly dumb Jarvis that runs entirely on an old Toshiba laptop with no GPU. He listens through a Kinect v2 microphone, answers questions about my projects from my own notes, and controls the lights through Home Assistant. Nothing, video included, leaves the machine.",
    description:
      "Paul runs on a Toshiba Satellite (i7-4720HQ, 16 GB, Debian) that is on all the time anyway. The rule from the start was that everything stays local: no cloud model, and no video or personal data leaves the laptop. He hears me through the Kinect v2's microphone array (the light panel's mic is the backup), and I turn listening on and off from a tile on my ESP32-S3 light panel. A small SetFit classifier decides whether a request needs a tool or is just conversation, then a fine-tuned MiniCPM5 1B served by Ollama writes the reply and calls tools: Home Assistant over MCP for the lights (he works out which lamp I mean instead of needing exact names), a search over my project notes, and the Kinect for where I am in the room. Replies are spoken with Gradium Phonon, which replaced Piper because Piper didn't sound good. I want him to talk like JARVIS, so he pushes back and makes jokes.",
    technicalDetails: [
      { label: "Hardware", detail: "Toshiba Satellite laptop, i7-4720HQ (AVX2), 16 GB RAM, Debian trixie, CPU only. I decided against running the model on my desktop GPU so everything stays on one always-on box." },
      { label: "Model", detail: "MiniCPM5 1B, fine-tuned in several rounds on Google Colab. The tuned 1B beat the 2B it replaced on this laptop, and a tuned LFM3 1.7B was ruled out because every reply took about 30 s." },
      { label: "Routing", detail: "A SetFit classifier sends each request either to the tool path or straight to chat before the LLM runs." },
      { label: "Notes", detail: "My project notes are markdown files collected with a small script and searched as a tool, so Paul decides when to look something up instead of having it stuffed into every prompt." },
      { label: "Voice", detail: "Kinect v2 mic in, end of speech detected by silence, Gradium Phonon text to speech out." },
    ],
    objective:
      "A useful assistant that is fast enough to talk to on a ten-year-old CPU, relies on tools instead of facts baked into the model, and keeps everything in my apartment.",
    architecture:
      "Mic audio goes to speech to text, then the router, then the LLM, which can call the light, notes and position tools before the reply goes to text to speech. The light panel only toggles listening and shows Paul's status and errors. The fine-tuning goal for the later rounds is a small model that calls many tools and knows when to use them, with a larger model's answers used as teacher data.",
    images: [
      { src: "/assets/paul/paul-pipeline.png", alt: "Block diagram of Paul: Kinect v2 microphone to speech to text, SetFit router, fine-tuned MiniCPM5 1B with Home Assistant, notes search and Kinect position tools, then text to speech", caption: "How a request moves through Paul", aspect: "landscape" },
    ],
    seoTitle: "Paul: Local Voice Assistant on a CPU-Only Laptop | Ethan Suttor",
    seoDescription:
      "A fully local voice assistant on an old laptop: Kinect v2 mic, SetFit router, fine-tuned MiniCPM5 1B on Ollama, Home Assistant tools and local text to speech.",
    keywords: ["Local LLM", "Voice assistant", "Edge AI", "Fine-tuning", "MiniCPM", "Ollama", "SetFit", "Home Assistant", "Kinect v2"],
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
  },
  {
    slug: "dual-factor-hardware-security",
    featured: true,
    hideOnHome: true,
    title: "Dual-Factor Hardware Security System",
    tag: "Class project · Microcontrollers",
    techStack: [
      { label: "ATmega328PB", category: "MCU" },
      { label: "Bare-Metal C", category: "LANGUAGE" },
      { label: "AVR-GCC", category: "TOOLCHAIN" },
      { label: "UART + PWM", category: "INTERFACE" },
    ],
    summary:
      "A door lock that asks for two things: a 4-digit code on a keypad, then a password over UART. Bare-metal C on an ATmega328PB, with Timer1 PWM driving the servo.",
    description:
      "A two-factor door lock written in bare-metal C for an ATmega328PB Xplained Mini. A 4x4 membrane switch keypad feeds a 30ms software debouncer that filters contact bounce on each keypress. A strcmp() checks the 4-digit code. If it matches, the firmware sends a prompt over UART to a connected terminal for a second password. A correct password triggers Timer1 in Fast PWM mode to output a 2.0ms duty-cycle pulse, actuating a Datan B1122 servo to unlock for 5 seconds. State transitions are managed entirely through ISRs.",
    technicalDetails: [
      { label: "Debouncer", detail: "30ms software debounce loop per keypress on 4x4 membrane matrix" },
      { label: "Code Match", detail: "strcmp() against stored 4-digit entry; immediate retry on mismatch" },
      { label: "UART", detail: "uart_putstr() prompt for second factor; password verified before actuating servo" },
      { label: "Actuation", detail: "Timer1 Fast PWM, 2.0ms pulse to Datan B1122 servo, 5-second unlock window" },
    ],
    images: [
      { src: "/assets/doorlock_hardware.jpeg", alt: "Door lock prototype: ATmega328PB Xplained Mini wired to a 4x4 membrane keypad, a 16x2 LCD, a breadboard and a hobby servo", caption: "Hardware Prototype", aspect: "portrait" },
      { src: "/assets/doorlock_schematic.png", alt: "Wiring schematic of the door lock: 4x4 keypad on Port D and Port B of the ATmega328, and the servo signal, power and ground", caption: "Wiring Schematic" },
      { src: "/assets/doorlock_flowchart.png", alt: "Flowchart of the door lock firmware: keypad code check, UART password check, then servo unlock", caption: "Program Flow", aspect: "portrait" },
    ],
    githubHref: "https://github.com/Ethansuttor/ECE-412-Microcontrollers",
    seoTitle: "ATmega328PB Two-Factor Door Lock in Bare-Metal C | Ethan Suttor",
    seoDescription:
      "Embedded systems project: a two-factor door lock on an ATmega328PB in bare-metal C, with keypad debouncing, a UART password prompt and Timer1 PWM servo control.",
    keywords: ["Embedded Systems", "Microcontrollers", "AVR", "Interrupts", "ISR", "Keypad Debounce", "Servo Control", "Hardware Security"],
    datePublished: "2026-05-17",
    dateModified: "2026-05-17",
  },
  {
    slug: "esp32-obd2-logger",
    featured: false,
    hideOnHome: true,
    title: "ESP32-S3 OBD2 Logger for My CR-V (in design)",
    tag: "Personal project · PCB design, in progress",
    techStack: [
      { label: "ESP32-S3", category: "MCU" },
      { label: "TCAN3413", category: "CAN" },
      { label: "LMR51625", category: "POWER" },
      { label: "W25Q128 + microSD", category: "STORAGE" },
      { label: "LSM6DSOX", category: "IMU" },
      { label: "MAX-M10S", category: "GNSS" },
      { label: "KiCad", category: "EDA" },
    ],
    summary:
      "A read-only OBD2 logger for my 2009 Honda CR-V, built around an ESP32-S3 and a CAN FD transceiver. It is still on paper: the schematic is started and I'll route the board myself. The plan is to log raw CAN frames to flash so a sudden power loss can't corrupt the log, then use the data to spot slow drifts before they turn into a check engine light.",
    description:
      "The CR-V's diagnostic bus is on OBD2 pins 6 and 14, so the logger talks CAN through a TCAN3413 behind a PESD2CANFD24V ESD diode and an ACT45B common mode choke. It never writes to the car. Power comes off pin 16 through a PTC fuse, an SMCJ33CA TVS and a Schottky into an LMR51625 buck, with a TLV3012 comparator watching the input so the ESP32 gets a warning and about 54 mJ of holdup from 1000 µF to close out the log when the key goes off. Logs go to a 16 MB NOR flash first and a microSD card second, with an LSM6DSOX IMU and a MAX-M10S GPS for context and USB-C (data only) to pull data or feed the head unit. At startup it tries 500 kbit/s 11-bit CAN first, then 29-bit, then 250 kbit/s, and it polls fast values at 10 Hz, slower ones at 1 Hz and the slowest every 10 s, with trouble codes checked every 30 s.",
    technicalDetails: [
      { label: "Bus", detail: "CAN on pins 6 and 14 through a TCAN3413. K-Line on pin 7 is left out of v1. Read only: the logger only sends standard OBD2 requests." },
      { label: "Front end", detail: "PTC 1812L050/60MR, SMCJ33CA TVS and MBRS2H100T3G Schottky into an LMR51625 buck. Good enough for a personal v1; a product would need a proper surge stopper for load dump." },
      { label: "Logging", detail: "Raw frames to a W25Q128 NOR flash as the crash-safe store, microSD on a best-effort basis with CRC'd chunks. I estimate about 8 MB per hour." },
      { label: "Power loss", detail: "TLV3012 comparator on the input as a power-fail warning, 1000 µF of holdup (about 54 mJ) to finish the write." },
      { label: "Cost", detail: "About $41 a board from DigiKey at quantity 10, or about $29 through JLCPCB, at December 2026 prices." },
    ],
    objective:
      "Learn CAN and automotive power on a car I own, and collect enough data to try catching faults early: first simple baselines and drift tracking, then a small int8 model on the ESP32-S3. I'll judge that by false alarms per 100 hours of driving and how much warning it gives.",
    architecture:
      "OBD2 power goes through the protection chain to the buck, and the CAN pair goes through the ESD diode and choke to the transceiver and into the ESP32-S3. The NOR flash, SD card, IMU and GPS hang off the ESP32, and a TPS22917 load switch lets it turn off the peripheral rail. I started the schematic on December 2, 2026 and haven't ordered boards yet.",
    images: [
      { src: "/assets/obd-logger/obd-block-diagram.png", alt: "Block diagram of the OBD2 logger: OBD2 port through fuse, TVS and Schottky to a buck and ESP32-S3; CAN pins through ESD diode and choke to a TCAN3413; flash, microSD, IMU, GPS and USB-C on the ESP32", caption: "Planned v1 block diagram", aspect: "landscape" },
    ],
    seoTitle: "ESP32-S3 OBD2 CAN Logger PCB Design (In Progress) | Ethan Suttor",
    seoDescription:
      "Design of a read-only ESP32-S3 OBD2 logger for a 2009 Honda CR-V: CAN transceiver, automotive input protection, power-fail holdup and crash-safe flash logging.",
    keywords: ["OBD2", "CAN bus", "ESP32-S3", "Automotive electronics", "PCB design", "Data logger", "TCAN3413", "Load dump protection"],
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
