window.skillsetCategories = [
  { key: 'Languages', label: 'Languages', color: '#FFDD89' },
  { key: 'AI & ML', label: 'AI & ML', color: '#F26223' },
  { key: 'Security', label: 'Security', color: '#957244' },
  { key: 'Systems & Infra', label: 'Systems & Infra', color: '#222222' }
];

var skillset = {
  'Agentic Pentesting': {
    'Languages': ['Python', 'Go'],
    'AI & ML': ['Agentic AI', 'Applied ML'],
    'Security': ['AppSec & Pentest', 'Vuln Triage'],
    'Systems & Infra': ['Sandboxing', 'Distributed Sys.'],
    'description': `<strong>Autonomous Agentic Pentesting &amp; Triage (Google):</strong> Designed and built autonomous agentic penetration-testing and auditable vulnerability triage systems with isolated sandbox exploit validation across production services.`
  },
  'ML Malware Defense': {
    'Languages': ['Python', 'C / C++'],
    'AI & ML': ['Applied ML', 'Adversarial ML'],
    'Security': ['Malware Analysis', 'Reverse Eng.'],
    'Systems & Infra': ['Distributed Sys.'],
    'description': `<strong>Google Play ML Malware Defense:</strong> Deployed real-time ML malware inference pipelines, risk-based review systems, and preload malware detection protecting billions of Android devices.`
  },
  'Code Indexing': {
    'Languages': ['C / C++', 'Go', 'Python'],
    'AI & ML': ['Applied ML'],
    'Security': ['Vuln Triage'],
    'Systems & Infra': ['Distributed Sys.'],
    'description': `<strong>Distributed Code Indexing (Google):</strong> Engineered large-scale distributed code indexing infrastructure covering hundreds of billions of code entities, cutting search latency by 24x and supporting high-throughput ML inference.`
  },
  'Cloud Security': {
    'Languages': ['Go', 'Python'],
    'AI & ML': [],
    'Security': ['AppSec & Pentest', 'Vuln Triage'],
    'Systems & Infra': ['Cloud & K8s', 'Sandboxing'],
    'description': `<strong>Google Distributed Cloud (GDC) Security:</strong> Part of the federated security team conducting security design reviews, threat modeling, vulnerability management and remediation, and pentesting.`
  },
  'Tureis (SenSys)': {
    'Languages': ['Python'],
    'AI & ML': ['Transformers', 'Applied ML'],
    'Security': ['IoT & NetSec'],
    'Systems & Infra': ['Edge / IoT'],
    'description': `<strong>Tureis (Accepted, ACM SenSys 2027):</strong> Self-supervised, sub-megabyte encoder-only Transformer for single- and multi-failure sensor localization in smart homes running locally on Raspberry Pi gateways. Preprint on <a href="https://arxiv.org/abs/2603.10038" target="_blank" rel="noopener">arXiv</a>.`
  },
  'MUD-Visualizer': {
    'Languages': ['JavaScript'],
    'AI & ML': [],
    'Security': ['IoT & NetSec'],
    'Systems & Infra': ['Edge / IoT'],
    'description': `<strong>MUD-Visualizer (Black Hat USA Arsenal 2020):</strong> Open-source conflict analyzer and visualizer for IETF RFC 8520 MUD policies built during my Cisco internship. Demoed to NIST NCCoE/MITRE and forked by NIST (NIST-MUD) and CIRA Labs. Available on <a href="https://github.com/iot-onboarding/mud-visualizer" target="_blank" rel="noopener">GitHub</a> and <a href="https://mudmaker.org" target="_blank" rel="noopener">mudmaker.org</a>.`
  },
  'ParadoxCatcher': {
    'Languages': ['Python'],
    'AI & ML': ['Applied ML', 'Adversarial ML'],
    'Security': ['AppSec & Pentest'],
    'Systems & Infra': [],
    'description': `<strong>ParadoxCatcher (HICSS-55 Best Paper Nominee):</strong> Markov-model configuration generator for human-centered browser anti-fingerprinting. Code on <a href="https://github.com/ParadoxCatcher/ParadoxCatcher" target="_blank" rel="noopener">GitHub</a> and paper <a href="http://hdl.handle.net/10125/80257" target="_blank" rel="noopener">here</a>.`
  },
  'Securtle': {
    'Languages': ['Python'],
    'AI & ML': [],
    'Security': ['IoT & NetSec'],
    'Systems & Infra': ['Edge / IoT'],
    'description': `<strong>Securtle (BSidesSTL 2019):</strong> Ambient home-network security prototype on Raspberry Pi combining passive and active Bluetooth/BLE and Wi-Fi scanning to communicate real-time IoT network risk.`
  },
  'CxSystem2 & CUDA': {
    'Languages': ['Python', 'C / C++', 'CUDA'],
    'AI & ML': ['Applied ML'],
    'Security': [],
    'Systems & Infra': ['GPU / HPC', 'Distributed Sys.'],
    'description': `<strong>CxSystem2 &amp; CUDA-Cox:</strong> Open-source GPU-accelerated computational modeling tools: CxSystem/CxSystem2 cortical simulator (<a href="https://github.com/VisualNeuroscience-UH/CxSystem2" target="_blank" rel="noopener">GitHub</a>) and CUDA-Cox effective connectivity analysis (<a href="https://ieeexplore.ieee.org/abstract/document/7549047" target="_blank" rel="noopener">IEEE JSTSP</a>).`
  }
};

var security_bibtex = [
  `@inproceedings{borhani2027tureis,
    title={Tureis: Transformer-based Unified Resilience for IoT Devices in Smart Homes},
    author={Borhani, Alireza and Andalibi, Vafa and Asgari, Bahar},
    booktitle={Proceedings of the ACM Conference on Embedded Networked Sensor Systems (SenSys)},
    year={2027},
    note={Accepted, May 2027},
    url={https://arxiv.org/abs/2603.10038}
  }`,
  `@inproceedings{caven2024sbom,
    title={Using an SBOM to Mitigate a Lemons Market},
    author={Caven, Peter J and Ma, Xinyao and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the Cyber Supply Chain Risk Management for Critical Systems Conference (CySCRM), Pacific Northwest National Laboratory (PNNL)},
    pages={38--45},
    year={2024},
    url={https://www.pnnl.gov/sites/default/files/media/file/Using%20an%20SBOM%20to%20Mitigate%20a%20Lemons%20Market%20Chaoro.pdf}
  }`,
  `@inproceedings{abbott2023kids,
    title={Kids, Cats, and Control: Designing Privacy and Security Dashboards for IoT Home Devices},
    author={Abbott, Jacob and Dev, Jayati and Kim, DongInn and Gopavaram, Shakthidhar Reddy and Iyer, Meera and Sadam, Shivani and Mare, Shrirang and Ringenberg, Tatiana Renae and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the Symposium on Usable Security (USEC / NDSS Workshop)},
    year={2023}
  }`,
  `@inproceedings{abbott2022privacy,
    title={Privacy Lessons Learnt from Deploying an IoT Ecosystem in the Home},
    author={Abbott, Jacob and Dev, Jayati and Kim, DongInn and Gopavaram, Shakthidhar Reddy and Iyer, Meera and Sadam, Shivani and Mare, Shrirang and Ringenberg, Tatiana Renae and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the ACM European Symposium on Usable Security (EuroUSEC)},
    pages={98--110},
    year={2022}
  }`,
  `@inproceedings{andalibi2022criteria,
    title={Criteria and Analysis for Human-Centered Browser Fingerprinting Countermeasures},
    author={Andalibi, Vafa and Sadeqi Azer, Erfan and Camp, L Jean},
    booktitle={Proceedings of the 55th Hawaii International Conference on System Sciences (HICSS)},
    year={2022},
    note={Best Paper Award Nominee, Software Technology Track},
    url={http://hdl.handle.net/10125/80257}
  }`,
  `@inproceedings{andalibi2021visualization,
    title={Is Visualization Enough? Evaluating the Efficacy of MUD-Visualizer in Enabling Ease of Deployment for Manufacturer Usage Description (MUD)},
    author={Andalibi, Vafa and Dev, Jayati and Kim, DongInn and Lear, Eliot and Camp, L Jean},
    booktitle={Proceedings of the 37th Annual Computer Security Applications Conference (ACSAC)},
    pages={337--348},
    year={2021}
  }`,
  `@inproceedings{andalibi2021analysis,
    title={On the Analysis of MUD-Files' Interactions, Conflicts, and Configuration Requirements Before Deployment},
    author={Andalibi, Vafa and Lear, Eliot and Kim, DongInn and Camp, L Jean},
    booktitle={Proceedings of the 5th EAI International Conference on Safety and Security in Internet of Things (SaSeIoT), Springer},
    year={2021}
  }`,
  `@inproceedings{andalibi2021making,
    title={Making Access Control Easy in IoT},
    author={Andalibi, Vafa and Dev, Jayati and Kim, DongInn and Lear, Eliot and Camp, L Jean},
    booktitle={Proceedings of the IFIP International Symposium on Human Aspects of Information Security and Assurance (HAISA), Springer},
    pages={127--137},
    year={2021}
  }`,
  `@inproceedings{kim2021protecting,
    title={Protecting IoT Devices through Localized Detection of BGP Hijacks for Individual Things},
    author={Kim, DongInn and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the IEEE Security and Privacy Workshops (SPW / SafeThings)},
    pages={260--267},
    year={2021}
  }`,
  `@inproceedings{kim2020fingerprinting,
    title={Fingerprinting Edge and Cloud Services in IoT},
    author={Kim, DongInn and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the 13th IEEE International Conference on Systematic Approaches to Digital Forensic Engineering (SADFE)},
    pages={13--21},
    year={2020}
  }`,
  `@inproceedings{andalibi2019throwing,
    title={Throwing MUD into the FOG: Defending IoT and Fog by Expanding MUD to Fog Network},
    author={Andalibi, Vafa and Kim, DongInn and Camp, L Jean},
    booktitle={Proceedings of the 2nd USENIX Workshop on Hot Topics in Edge Computing (HotEdge)},
    year={2019}
  }`,
  `@inproceedings{andalibi2017analysis,
    title={Analysis of Paradoxes in Fingerprint Countermeasures},
    author={Andalibi, Vafa and Christophe, Francois and Mikkonen, Tommi},
    booktitle={Proceedings of the 21st Conference of Open Innovations Association (FRUCT)},
    pages={398--401},
    year={2017}
  }`
];

var biomed_bibtex = [
  `@article{garnier2023biophysical,
    title={Biophysical Parameters Control Signal Transfer in Spiking Network},
    author={Garnier Artiñano, Tomás and Andalibi, Vafa and Atula, Iiris and Maestri, Matteo and Vanni, Simo},
    journal={Frontiers in Computational Neuroscience},
    volume={17},
    year={2023},
    url={https://doi.org/10.3389/fncom.2023.1011814}
  }`,
  `@article{andalibi2019controlling,
    title={Controlling Complexity of Cerebral Cortex Simulations---I: CxSystem, a Flexible Cortical Simulation Framework},
    author={Andalibi, Vafa and Hokkanen, Henri and Vanni, Simo},
    journal={Neural Computation (MIT Press)},
    volume={31},
    number={6},
    pages={1048--1065},
    year={2019}
  }`,
  `@article{hokkanen2019controlling,
    title={Controlling Complexity of Cerebral Cortex Simulations---II: Streamlined Microcircuits},
    author={Hokkanen, Henri and Andalibi, Vafa and Vanni, Simo},
    journal={Neural Computation (MIT Press)},
    volume={31},
    number={6},
    pages={1066--1084},
    year={2019}
  }`,
  `@article{christophe2017building,
    title={Building Wireless Sensor Networks with Biological Cultures: Components and Integration Challenges},
    author={Christophe, Francois and Laukkarinen, Teemu and Mikkonen, Tommi and Massera, Jonathan and Andalibi, Vafa},
    journal={International Journal of Parallel, Emergent and Distributed Systems},
    volume={32},
    number={1},
    pages={56--73},
    year={2017}
  }`,
  `@article{andalibi2016effective,
    title={Effective Connectivity Analysis in Brain Networks: A GPU-Accelerated Implementation of the Cox Method},
    author={Andalibi, Vafa and Christophe, Francois and Laukkarinen, Teemu and Mikkonen, Tommi},
    journal={IEEE Journal of Selected Topics in Signal Processing (JSTSP)},
    volume={10},
    number={7},
    pages={1226--1237},
    year={2016},
    url={https://ieeexplore.ieee.org/abstract/document/7549047}
  }`,
  `@inproceedings{andalibi2016simea,
    title={SiMEA: A Framework for Simulating Neurons on Multi-Electrode Array},
    author={Andalibi, Vafa and Aaltonen, Timo and Christophe, Francois and Mikkonen, Tommi},
    booktitle={Proceedings of the 38th Annual International Conference of the IEEE EMBC},
    pages={5965--5968},
    year={2016},
    note={Student Paper Competition Open Finalist}
  }`,
  `@inproceedings{christophesilico,
    title={From In-Silico Spiking Neural Networks to In-Vitro Neural Networks},
    author={Christophe, Francois and Andalibi, Vafa and Lenk, Kerstin and Mikkonen, Tommi and Hyttinen, Jari},
    booktitle={Proceedings of the 38th Annual International Conference of the IEEE EMBC},
    year={2016}
  }`,
  `@article{honko2015w2e,
    title={W2E---Wellness Warehouse Engine for Semantic Interoperability of Consumer Health Data},
    author={Honko, Harri and Andalibi, Vafa and Aaltonen, Timo and Parak, Jakub and Saaranen, Mika and Viik, Jari and Korhonen, Ilkka},
    journal={IEEE Journal of Biomedical and Health Informatics (JBHI)},
    volume={20},
    number={6},
    pages={1632--1639},
    year={2015}
  }`,
  `@article{christophe2015survey,
    title={Survey and Evaluation of Neural Computation Models for Bio-Integrated Systems},
    author={Christophe, Francois and Andalibi, Vafa and Laukkarinen, Teemu and Mikkonen, Tommi and Koskimies, Kai},
    journal={Nano Communication Networks (Elsevier)},
    volume={6},
    number={4},
    pages={155--165},
    year={2015}
  }`,
  `@inproceedings{andalibi2015data,
    title={Data Correction for Seven Activity Trackers Based on Regression Models},
    author={Andalibi, Vafa and Honko, Harri and Christophe, Francois and Viik, Jari},
    booktitle={Proceedings of the 37th Annual International Conference of the IEEE EMBC},
    pages={1592--1595},
    year={2015}
  }`,
  `@inproceedings{christophe2015pattern,
    title={Pattern Recognition with Spiking Neural Networks: A Simple Training Method},
    author={Christophe, Fran{\\c{c}}ois and Mikkonen, Tommi and Andalibi, Vafa and Koskimies, Kai and Laukkarinen, Teemu},
    booktitle={Proceedings of the 14th Symposium on Programming Languages and Software Tools (SPLST)},
    pages={296--308},
    year={2015}
  }`
];
