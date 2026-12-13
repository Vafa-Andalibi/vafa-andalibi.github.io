window.skillsetCategories = [
  { key: 'Languages', label: 'Languages', color: '#FFDD89' },
  { key: 'AI & ML', label: 'AI & ML', color: '#F26223' },
  { key: 'Security', label: 'Security', color: '#957244' },
  { key: 'Systems & Infra', label: 'Systems & Infra', color: '#222222' }
];

var skillset = {
  'Agentic Pentesting & Triage': {
    'Languages': ['Python', 'Go'],
    'AI & ML': ['Agentic AI', 'Applied ML'],
    'Security': ['Pentesting & AppSec', 'Vuln Triage & SAST'],
    'Systems & Infra': ['Sandboxing', 'Distributed Systems'],
    'description': `Designed and built autonomous agentic penetration-testing and auditable vulnerability triage systems with isolated sandbox exploit validation across production services.`
  },
  'ML Malware Defense': {
    'Languages': ['Python', 'C / C++'],
    'AI & ML': ['Applied ML', 'Adversarial ML'],
    'Security': ['Malware Analysis', 'Binary & Rev. Eng.'],
    'Systems & Infra': ['Distributed Systems'],
    'description': `Deployed real-time ML malware inference pipelines, risk-based review systems, and preload malware detection protecting billions of Android devices on Google Play.`
  },
  'Distributed Code Indexing': {
    'Languages': ['C / C++', 'Go', 'Python'],
    'AI & ML': ['Applied ML'],
    'Security': ['Vuln Triage & SAST'],
    'Systems & Infra': ['Distributed Systems'],
    'description': `Engineered large-scale distributed code indexing infrastructure covering hundreds of billions of code entities, cutting search latency by 24x and supporting high-throughput ML inference.`
  },
  'Cloud Security Reviews': {
    'Languages': ['Go', 'Python'],
    'AI & ML': [],
    'Security': ['Pentesting & AppSec', 'Vuln Triage & SAST'],
    'Systems & Infra': ['Cloud & K8s', 'Sandboxing'],
    'description': `Part of the federated security team for Google Distributed Cloud (GDC), conducting security design reviews for new features, exception reviews, vulnerability management and remediation, and pentesting.`
  },
  'Tureis (SenSys \'27)': {
    'Languages': ['Python'],
    'AI & ML': ['Transformers', 'Applied ML'],
    'Security': ['IoT & Network Sec'],
    'Systems & Infra': ['Edge & Embedded'],
    'description': `Accepted at ACM SenSys 2027. A self-supervised, sub-megabyte encoder-only Transformer for single- and multi-failure sensor localization in smart homes running locally on Raspberry Pi gateways. Preprint on <a href="https://arxiv.org/abs/2603.10038" target="_blank" rel="noopener">arXiv</a>.`
  },
  'MUD-Visualizer (Black Hat \'20)': {
    'Languages': ['JavaScript'],
    'AI & ML': [],
    'Security': ['IoT & Network Sec'],
    'Systems & Infra': ['Edge & Embedded'],
    'description': `Open-source conflict analyzer and visualizer for IETF RFC 8520 Manufacturer Usage Description (MUD) policies built during my Cisco internship. Presented at Black Hat USA Arsenal 2020, demoed to NIST NCCoE/MITRE, and forked by NIST (NIST-MUD) and CIRA Labs. Available on <a href="https://github.com/iot-onboarding/mud-visualizer" target="_blank" rel="noopener">GitHub</a> and <a href="https://mudmaker.org" target="_blank" rel="noopener">mudmaker.org</a>.`
  },
  'ParadoxCatcher (HICSS \'22)': {
    'Languages': ['Python'],
    'AI & ML': ['Applied ML', 'Adversarial ML'],
    'Security': ['Pentesting & AppSec'],
    'Systems & Infra': [],
    'description': `Markov-model configuration generator for human-centered browser anti-fingerprinting (HICSS-55 Best Paper Award Nominee). Code on <a href="https://github.com/ParadoxCatcher/ParadoxCatcher" target="_blank" rel="noopener">GitHub</a> and paper <a href="http://hdl.handle.net/10125/80257" target="_blank" rel="noopener">here</a>.`
  },
  'Securtle (BSidesSTL \'19)': {
    'Languages': ['Python'],
    'AI & ML': [],
    'Security': ['IoT & Network Sec'],
    'Systems & Infra': ['Edge & Embedded'],
    'description': `Ambient home-network security prototype on Raspberry Pi combining passive and active Bluetooth/BLE and Wi-Fi scanning to communicate real-time IoT network risk (presented at BSidesSTL 2019).`
  },
  'CxSystem2 & CUDA-Cox': {
    'Languages': ['Python', 'C / C++', 'CUDA'],
    'AI & ML': ['Applied ML'],
    'Security': [],
    'Systems & Infra': ['GPU / HPC', 'Distributed Systems'],
    'description': `Open-source GPU-accelerated computational modeling tools: CxSystem/CxSystem2 cortical simulator (EU Human Brain Project Infrastructure Voucher, <a href="https://github.com/VisualNeuroscience-UH/CxSystem2" target="_blank" rel="noopener">GitHub</a>) and CUDA-Cox effective connectivity analysis (<a href="https://ieeexplore.ieee.org/abstract/document/7549047" target="_blank" rel="noopener">IEEE JSTSP</a>).`
  }
};

var journal_bibtex = [


]

var conference_bibtex = [
  `@inproceedings{borhani2027tureis,
    title={Tureis: Transformer-based Unified Resilience for IoT Devices in Smart Homes},
    author={Borhani, Alireza and Andalibi, Vafa and Asgari, Bahar},
    booktitle={Proceedings of the ACM Conference on Embedded Networked Sensor Systems (SenSys)},
    year={2027},
    note={Accepted, May 2027},
    url={https://arxiv.org/abs/2603.10038}
  }`,
  `@inproceedings{abbott2023kids,
    title={Kids, Cats, and Control: Designing Privacy and Security Dashboards for IoT Home Devices},
    author={Abbott, Jacob and Dev, Jayati and Kim, DongInn and Gopavaram, Shakthidhar Reddy and Iyer, Meera and Sadam, Shivani and Mare, Shrirang and Ringenberg, Tatiana Renae and Andalibi, Vafa and Camp, L Jean},
    booktitle={Proceedings of the Symposium on Usable Security (USEC / NDSS Workshop)},
    year={2023}
  }`,
  `@article{garnier2023biophysical,
    title={Biophysical Parameters Control Signal Transfer in Spiking Network},
    author={Garnier Artiñano, Tomás and Andalibi, Vafa and Atula, Iiris and Maestri, Matteo and Vanni, Simo},
    journal={Frontiers in Computational Neuroscience},
    volume={17},
    year={2023},
    url={https://doi.org/10.3389/fncom.2023.1011814}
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
    booktitle={Annual Computer Security Applications Conference},
    pages={337--348},
    year={2021}
  }`,
  `@inproceedings{andalibi2021making,
    title={Making Access Control Easy in IoT},
    author={Andalibi, Vafa and Dev, Jayati and Kim, DongInn and Lear, Eliot and Camp, L Jean},
    booktitle={International Symposium on Human Aspects of Information Security and Assurance},
    pages={127--137},
    year={2021},
    organization={Springer}
  }`
  ,
  `@inproceedings{kim2021protecting,
    title={Protecting IoT Devices through Localized Detection of BGP Hijacks for Individual Things},
    author={Kim, DongInn and Andalibi, Vafa and Camp, Jean},
    booktitle={2021 IEEE Security and Privacy Workshops (SPW)},
    pages={260--267},
    year={2021},
    organization={IEEE}
  }`
  ,
  `@inproceedings{andalibi2021analysis,
      title={On the Analysis of MUD-Files’ Interactions, Conflicts, and Configuration Requirements Before Deployment},
      author={Andalibi, V and Lear, E and Kim, D and Camp, J},
      booktitle={5th EAI International Conference on Safety and Security in Internet of Things, SaSeIoT. Springer},
      year={2021}
    }
    `,
  `@inproceedings{kim2020fingerprinting,
      title={Fingerprinting Edge and Cloud Services in IoT},
      author={Kim, DongInn and Andalibi, Vafa and Camp, L Jean},
      booktitle={2020 13th International Conference on Systematic Approaches to Digital Forensic Engineering (SADFE)},
      pages={13--21},
      year={2020},
      organization={IEEE}
    }`,
  `@inproceedings{andalibi2019throwing,
      title={Throwing MUD into the FOG: Defending IoT and Fog by expanding MUD to Fog network},
      author={Andalibi, Vafa and Kim, DongInn and Camp, Jean},
      booktitle={2nd USENIX Workshop on Hot Topics in Edge Computing (HotEdge 19)},
      year={2019}
    }`,
  `@inproceedings{andalibi2017analysis,
      title={Analysis of Paradoxes in Fingerprint Countermeasures},
      author={Andalibi, Vafa and Christophe, Francois and Mikkonen, Tommi and others},
      booktitle={Proceedings of the 21st Conference of Open Innovations Association FRUCT, University of Helsinki, Helsinki, Finland},
      year={2017},
      organization={FRUCT Oy}
    }`,
  `@inproceedings{andalibi2015data,
        title={Data correction for seven activity trackers based on regression models},
        author={Andalibi, Vafa and Honko, Harri and Christophe, Francois and Viik, Jari},
        booktitle={37th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC)},
        pages={1592--1595},
        year={2015},
        organization={IEEE}
      }`,
  `@inproceedings{christophe2015pattern,
        title={Pattern recognition with spiking neural networks: a simple training method},
        author={Christophe, Fran{\c{c}}ois and Mikkonen, Tommi and Andalibi, Vafa and Koskimies, Kai and Laukkarinen, Teemu},
        booktitle={14th Symposium on Programming Languages and Software Tools},
        pages={296--308},
        year={2015}
      }`,

  `@inproceedings{andalibi2016simea,
        title={SiMEA: a Framework for simulating neurons on Multi-Electrode Array},
        author={Andalibi, Vafa and Aaltonen, Timo and Christophe, Francois and Mikkonen, Tommi},
        booktitle={38th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC)},
        pages={5965--5968},
        year={2016},
        organization={IEEE}
      }`,
  `@article{christophesilico,
        title={From in-silico Spiking Neural Networks to in-vitro Neural Networks},
        author={Christophe, Francois and Andalibi, Vafa and Lenk, Kerstin and Mikkonen, Tommi and Hyttinen, Jari},
        booktitle={38th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC)},
        year={2016},
      }`,

  `@article{christophe2015survey,
        title={Survey and evaluation of neural computation models for bio-integrated systems},
        author={Christophe, Francois and Andalibi, Vafa and Laukkarinen, Teemu and Mikkonen, Tommi and Koskimies, Kai},
        journal={Nano Communication Networks},
        volume={6},
        number={4},
        pages={155--165},
        year={2015},
        publisher={Elsevier}
      }`,
  `@article{honko2015w2e,
        title={W2E---Wellness Warehouse Engine for Semantic Interoperability of Consumer Health Data},
        author={Honko, Harri and Andalibi, Vafa and Aaltonen, Timo and Parak, Jakub and Saaranen, Mika and Viik, Jari and Korhonen, Ilkka},
        booktitle={IEEE journal of biomedical and health informatics},
        volume={20},
        number={6},
        pages={1632--1639},
        year={2015},
        publisher={IEEE}
      }`,
  `@article{andalibi2019controlling,
        title={Controlling complexity of cerebral cortex simulations—I: CxSystem, a flexible cortical simulation framework},
        author={Andalibi, Vafa and Hokkanen, Henri and Vanni, Simo},
        booktitle={Neural computation},
        volume={31},
        number={6},
        pages={1048--1065},
        year={2019},
        publisher={MIT Press}
      }`,
  `@article{hokkanen2019controlling,
        title={Controlling complexity of cerebral cortex simulations—II: Streamlined microcircuits},
        author={Hokkanen, Henri and Andalibi, Vafa and Vanni, Simo},
        booktitle={Neural computation},
        volume={31},
        number={6},
        pages={1066--1084},
        year={2019},
        publisher={MIT Press}
      }`,
  `@article{christophe2017building,
        title={Building wireless sensor networks with biological cultures: components and integration challenges},
        author={Christophe, Francois and Laukkarinen, Teemu and Mikkonen, Tommi and Massera, Jonathan and Andalibi, Vafa},
        booktitle={International Journal of Parallel, Emergent and Distributed Systems},
        volume={32},
        number={1},
        pages={56--73},
        year={2017},
        publisher={Taylor \& Francis}
      }`,
  `@article{andalibi2016effective,
        title={Effective Connectivity Analysis in Brain Networks: A GPU-Accelerated Implementation of the Cox Method},
        author={Andalibi, Vafa and Christophe, Francois and Laukkarinen, Teemu and Mikkonen, Tommi},
        booktitle={IEEE Journal of Selected Topics in Signal Processing},
        volume={10},
        number={7},
        pages={1226--1237},
        year={2016},
        publisher={IEEE}
      }`
]