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
  githubHref: string;
  /** Set when the project has a dated build log to link out to. */
  blogHref?: string;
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
      "An STM32F405 flight controller for a 4S quad, running Betaflight on targets I wrote (ETHANF405 for v1, IRISF405 for v2). v1 is 80 × 80 mm and flies. v2, called IRIS, is 55 × 55 mm, about 53% less board, and adds 16 MB of blackbox flash, a barometer, GPS and optical flow ports, a header for a salvaged Hubsan camera, and a 5 V buck sized for 3 A. v2 is built and running on the bench; it hasn't flown yet.",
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
      { src: "/assets/drone-pcb-assembled.jpeg", alt: "Assembled STM32F405 flight controller PCB after hotplate reflow", caption: "Assembled Board", aspect: "portrait" },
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
        alt: "KiCad 3D render of the IRIS v2 flight controller: square black-masked board with the STM32 in the middle and JST connectors around the edges",
        caption: "IRIS (v2) 3D Render",
      },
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
    slug: "dual-factor-hardware-security",
    featured: true,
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
    slug: "fpga-hierarchical-alu",
    featured: true,
    title: "FPGA Hierarchical ALU & 7‑Segment Display Controller",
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
    seoTitle: "FPGA VHDL Counter & 7-Segment Driver on Artix-7 | Ethan Suttor",
    seoDescription:
      "FPGA digital design in VHDL on a Basys3 Artix-7: a hierarchical 0 to 1000 up/down counter with debouncer, BCD converter and 7-segment driver, each testbenched.",
    keywords: ["FPGA", "VHDL", "Digital Design", "Artix-7", "Basys3", "Vivado", "Testbench", "BCD", "Seven-Segment Display"],
    datePublished: "2026-05-17",
    dateModified: "2026-05-17",
  },
  {
    slug: "cmos-vlsi-physical-layout",
    featured: false,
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
];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}
