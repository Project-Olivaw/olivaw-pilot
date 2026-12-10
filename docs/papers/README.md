# Related papers and projects

A reading list for taking this controller app further. Every link was opened when the entry was added.
**Read first** marks the three to start with.

## What makes a handheld driving interface work?

| | Paper | What to take from it for this repo |
| --- | --- | --- |
| **Read first** | Terrence Fong, Charles Thorpe. *Vehicle Teleoperation Interfaces.* Autonomous Robots, 2001. [link](https://doi.org/10.1023/A:1011295826834) | A survey that includes handheld touch interfaces for driving; it frames the choice between the joystick, the d-pad and higher-level commands. |
| | Jessie Y. C. Chen, Ellen C. Haas, Michael J. Barnes. *Human Performance Issues and User Interface Design for Teleoperated Robots.* IEEE Transactions on Systems, Man, and Cybernetics, Part C, 2007. [link](https://doi.org/10.1109/TSMCC.2007.905819) | What delay and a low update rate do to a driver, and which feedback (speed, link state, battery) helps them compensate. |

## How much delay can the stick-to-wheel path have?

| | Paper | What to take from it for this repo |
| --- | --- | --- |
| **Read first** | I. Scott MacKenzie, Colin Ware. *Lag as a Determinant of Human Performance in Interactive Systems.* CHI, 1993. [link](https://doi.org/10.1145/169059.169431) | Measured loss of performance as lag grows, a basis for the 20 Hz send schedule in `sendPolicy.ts` and for a latency readout in the app. |
| | Thomas B. Sheridan. *Space Teleoperation Through Time Delay: Review and Prognosis.* IEEE Transactions on Robotics and Automation, 1993. [link](https://doi.org/10.1109/70.258052) | Why safety stays on the vehicle when the link is slow or lost, which is the reason the app only ever asks the firmware for less. |

## What can the BLE link deliver from a phone?

| | Paper | What to take from it for this repo |
| --- | --- | --- |
| **Read first** | Carles Gomez, Joaquim Oller, Josep Paradells. *Overview and Evaluation of Bluetooth Low Energy: An Emerging Low-Power Wireless Technology.* Sensors, 2012. [link](https://www.mdpi.com/1424-8220/12/9/11734) | How the connection interval bounds the rate and delay of writes, which explains why sending faster than the interval only queues frames. |
| | Jacopo Tosi, Fabrizio Taffoni, Marco Santacatterina, Roberto Sannino, Domenico Formica. *Performance Evaluation of Bluetooth Low Energy: A Systematic Review.* Sensors, 2017. [link](https://www.mdpi.com/1424-8220/17/12/2898) | Measured latency, throughput and range across phones and chips, to compare with what the link pill reports. |

## Open-source projects and datasets

| Project | What to read in it |
| --- | --- |
| [react-native-ble-plx](https://github.com/dotintent/react-native-ble-plx) | The BLE library used here; its notes on MTU, connection priority and write types per platform. |
| [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/) | Why a native module needs a dev build and how it is produced. |
| [Bluetooth Core Specification](https://www.bluetooth.com/specifications/specs/core-specification-6-0/) | The source for write-without-response, notifications and connection parameters. |
| [TrouBLE](https://github.com/embassy-rs/trouble) | The stack on the car's side of the link, to read when a connection parameter request is refused. |

## Where this could go next

- **Measure and show latency.** Time a write against the telemetry echo of the motor bars and display it; compare with MacKenzie and Ware.
- **Ask for a faster connection.** Request high connection priority on Android and check the effect against the numbers in Gomez et al., and Tosi et al.
- **Beyond the stick.** Fong and Thorpe describe supervisory commands, such as tapping a goal on the hub's map, as the next interface once the car can navigate.
