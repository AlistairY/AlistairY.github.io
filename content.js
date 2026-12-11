/* Website copy and research content. English only. */
window.SITE_CONTENT = {
  "ui": {
    "skip": "Skip to content",
    "navAbout": "About",
    "navResearch": "Research",
    "navProjects": "Selected work",
    "navNotes": "Blog",
    "eyebrow": "MACHINE LEARNING & PHYSICS",
    "heroDescription": "How neural networks learn structure,<br>and when that structure generalizes.",
    "heroResearch": "Research interests",
    "heroWork": "Explore selected work",
    "orbitAlt": "Phase-space trajectories around a shared centre, illustrating structure across experiences",
    "orbitCaption": "Representations, dynamics & memory",
    "aboutTitle": "About Me",
    "aboutAside": "",
    "about1": "I’m Leqian Yang, an undergraduate at the University of Science and Technology of China (USTC) studying artificial intelligence and physics. I am advised by <a href=\"https://kindxiaoming.github.io/\" target=\"_blank\" rel=\"noopener\">Ziming Liu</a> at Tsinghua University and <a href=\"https://collegeai.tsinghua.edu.cn/en/People/Full_time_PI/Liu_Ziyin.htm\" target=\"_blank\" rel=\"noopener\">Liu Ziyin</a> at Tsinghua University.",
    "about2": "My research in <strong>learning dynamics and interpretability</strong> starts from a simple observation: outward metrics alone rarely reveal what a network has learned or why a training recipe works. Models at the same loss can form different internal geometries, and a model that predicts the wrong trajectory may still encode the right rule internally. To understand these phenomena, I look for <strong>simple, testable mechanisms</strong> by combining theoretical analysis of minimal models with controlled experiments and causal interventions. I study how data structure and optimization dynamics shape internal representations, and how those representations govern behavior in diffusion and physical world models. Stepping back from individual models, I also ask how observing internal dynamics can inform architecture and optimizer choices, and when experience from one training task is useful on another.",
    "questionLabel": "A continuing research question",
    "question": "How does learning work, and when can the knowledge we gain from it be reused?",
    "researchTitle": "Research focus",
    "researchAside": "",
    "thread1": "Experience",
    "thread2": "Representation",
    "thread3": "New situations",
    "projectsTitle": "Selected work",
    "projectsAside": "",
    "filterAll": "All",
    "filterWorld": "World models",
    "filterLearning": "Learning",
    "filterPhysics": "Physics & computing",
    "notesTitle": "Blog",
    "notesAside": "",
    "notesIntro": "",
    "footer": "Learning dynamics & AI interpretability",
    "backTop": "Back to top",
    "close": "Close",
    "read": "Research overview",
    "status": "Research project",
    "detailLabel": "Research overview",
    "questionHeading": "Starting point",
    "approachHeading": "Experimental approach",
    "evidenceHeading": "What we have learned",
    "boundaryHeading": "Open questions",
    "figureHeading": "Experiment figure",
    "noteLabel": "Research note",
    "showProjects": "My related projects",
    "about3": "I also work on memory in physical systems and the computational methods used to predict them, including thermalization in perturbed Toda chains and learnable operators under finite compute budgets. Simple systems make it possible to turn a broad intuition into a sequence of tractable questions, and to see precisely which part of an explanation the evidence supports.",
    "profileRole": "Undergraduate",
    "profileMajor": "Artificial Intelligence & Physics",
    "profileUniversity": "University of Science and Technology of China",
    "profileEmail": "Get in touch",
    "copyEmail": "Copy email",
    "copiedEmail": "Email copied",
    "copyFallback": "Please use the address shown above",
    "welcome": "I’m always happy to exchange ideas with people who share these interests, whether about ongoing research, a puzzling observation, or a possible collaboration. Feel free to get in touch.",
    "hobbies": "Outside of research, I enjoy cooking, puzzle hunts, running, and badminton.",
    "blogPlaceholder": "Coming soon",
    "blogDescription": "A place for research notes and other writing.",
    "filterResearch": "AI research"
  },
  "areas": [
    {
      "label": "REPRESENTATIONS & GEOMETRY",
      "title": "Representations & geometry",
      "text": "How knowledge is organized inside a network, and how representation geometry reflects the learning process and shapes model behavior.",
      "filter": "learning"
    },
    {
      "label": "LEARNING DYNAMICS",
      "title": "Learning dynamics",
      "text": "Tracing how representations and behaviors develop during training, and seeking mechanisms that explain learning phenomena and can be tested experimentally.",
      "filter": "learning"
    },
    {
      "label": "PHYSICAL WORLD MODELS",
      "title": "Physical world models",
      "text": "Using diffusion models and video prediction to study how models acquire, represent, and use knowledge of physical systems.",
      "filter": "world"
    },
    {
      "label": "LEARNING & GENERALIZATION",
      "title": "Learning & generalization",
      "text": "What do models learn from data, and how does that knowledge carry to new situations? I study the connections between data structure, learning, and generalization. I’m also exploring when task structure, model choices and training budgets make past experience useful on a new task.",
      "filter": "learning"
    }
  ],
  "projects": [
    {
      "id": "metamodel",
      "category": "research",
      "image": "metamodel-schematic-20261211.png",
      "meta": "META-LEARNING · EXPERIMENT SELECTION",
      "title": "Meta-Model: Learning from Training Experience",
      "description": "Can experience from previous experiments help us decide what to train next? I study how models of training behavior can guide architecture and hyperparameter search, and when that experience transfers to a new task.",
      "question": "A configuration that works on one dataset may fail on another. What should we retain from past experiments, and how should that knowledge be revised as results arrive from a new task?",
      "approach": "We represent candidate models with executable, typed specifications and learn from their training outcomes. On a new task, a surrogate conditions on observed results and combines uncertainty estimates with a transferable prior to select the next experiments. Matched-observation comparisons separate better use of existing evidence from better experiment selection.",
      "evidence": "The latest system combines local exploration, global proposals, and a prior whose influence decreases as task-specific evidence accumulates. Across 86 HPO-B test tasks and five initializations per task, the prior reduced mean normalized regret AUC by 29.5% relative to the same search engine without a prior, under a 50-evaluation budget. Earlier controlled studies did not establish a consistent benefit from handcrafted task statistics.",
      "boundary": "The HPO-B result concerns a specific benchmark and evaluation budget. It does not establish that every task representation helps transfer or that the method is universally better across search spaces.",
      "caption": "Conceptual overview of Meta-Model: training-history priors and new-task observations inform predictions and uncertainty-guided experiment selection. Matched-observation recommendation and active search are evaluated separately. Curves and scores are illustrative, not measured results.",
      "status": "Ongoing research",
      "links": [],
      "summary": "Learning from past training runs to predict model performance and choose the next experiment on a new task."
    },
    {
      "id": "rg4ai",
      "category": "world",
      "image": "rg-for-ai-schematic-20261211.png",
      "meta": "GENERATIVE DYNAMICS · MULTISCALE COMPUTATION",
      "title": "RG for AI: Multiscale Generative Dynamics",
      "description": "What should a generative model resolve first: broad spatial structure or fine detail? I explore renormalization-group-inspired generation and how computation should be distributed across spatial scales.",
      "question": "Coarse-to-fine generation can reduce computation, but discarding high-frequency modes also changes the learning problem. We ask whether its benefits come from the generative path, spatial decimation, or the allocation of training and sampling effort.",
      "approach": "In a controlled two-ball collision task, models observe four frames and generate the next 28. RG flow matching follows a frequency-dependent path and progressively restores spatial detail across four resolutions. We compare it with linear flow matching and VP, Carosso, and Polchinski diffusion, using ablations that retain full resolution, add register tokens, or redistribute computation across scales.",
      "evidence": "Preliminary single-seed experiments reveal a quality–compute tradeoff. In a 32.6M-parameter, fixed-update comparison, multiscale RG flow matching lowered future-pixel MSE by 9.0% relative to linear flow matching and reduced measured training-step time by 14.1%. Retaining full resolution further lowered MSE at higher cost, while adding register tokens did not close the quality gap. Current work tests scale sampling and scale-specific parameterization.",
      "boundary": "These numbers come from small-model diagnostic runs, not the full 490M multi-seed protocol. Equal network-call counts do not imply equal computation when token counts differ, and lower pixel error alone does not establish better physical reasoning.",
      "caption": "Conceptual overview of RG for AI: frequency-ordered generation and multiscale computation, with method comparisons separating spectral ordering from downsampling. Illustrated fields and curves are schematic, not generated samples or measured performance.",
      "status": "Ongoing research · preliminary results",
      "links": [],
      "summary": "Exploring renormalization-inspired generation and the tradeoff between prediction quality and computation across spatial scales."
    },
    {
      "id": "world-models",
      "category": "world",
      "image": "causal-writability-figure1.png",
      "meta": "VIDEO MODELS · CAUSAL INTERVENTIONS",
      "title": "A Chosen Future Can Still Be Rewritten: Causal Writability in Video Models",
      "description": "When a video model predicts the wrong motion, has it failed to learn the physics—or failed to use what it knows? We find that a small internal intervention can recover correct motion even after the model has chosen an incorrect future.",
      "question": "A wrong prediction does not necessarily mean that physical knowledge is absent. We ask whether correct motion remains available inside a video model, and whether intervening on that information can change the generated future.",
      "approach": "We train video models on color–motion correlations, then present conflicting evidence: a red mass whose observed motion is fast rather than slow. Low-dimensional edits derived from physical variables test where internal motion information can still control the output.",
      "evidence": "Correct motion can be restored through internal edits. At a fixed intervention strength, effectiveness closes sharply across network depth, although stronger downstream edits can still recover physical motion. Early writability also distinguishes errors that training later corrects from those that persist. The phenomenon is reproduced in a pretrained 1.3B video model.",
      "boundary": "The effect depends on intervention location and strength. Recovering correct motion in these settings does not by itself establish a general understanding of physics.",
      "caption": "Figure 1 from the paper: appearance–motion conflicts, an internal edit that restores physical motion, and the depth boundary for a fixed-strength intervention.",
      "status": "Research paper",
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2609.15980"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2609.15980"
        }
      ],
      "paperFigure": true,
      "summary": "Testing whether a video model can use the physical knowledge it encodes, through controlled conflicts and internal interventions."
    },
    {
      "id": "learning-dynamics",
      "category": "learning",
      "image": "eos-prh-schematic-20261211.png",
      "meta": "LEARNING DYNAMICS · REPRESENTATION GEOMETRY",
      "title": "EoS–PRH: learning dynamics & representation alignment",
      "description": "Two networks can solve the same task while preserving different internal geometries. Deep linear networks let me trace the roles of initialization, learning rate, and training noise.",
      "question": "Independently trained networks sometimes develop similar representations, but task error alone does not determine that similarity. Initial geometry can persist after fitting, while stochastic training can continue to separate replicas. The challenge is to explain when each factor matters.",
      "approach": "Starting with embedded deep linear networks, I describe output-relevant and geometric quantities through Gram states and model their finite-step evolution. Experiments track task error and CKA together, then test trajectory predictions by changing layerwise learning rates, shared versus independent minibatches, and training history.",
      "evidence": "Within the tested configurations, one distributional model connects slowly decaying initial-state memory at low rates, stronger alignment at intermediate rates, and differences maintained by relative fluctuations at higher rates. History interventions also distinguish differences already present across replicas from fluctuations occurring now.",
      "boundary": "The current predictions depend on the studied networks and data. Open problems include long-time behavior with anisotropic data at general finite step sizes, and extensions to deeper or nonlinear networks. Trajectory validation does not yet establish a global common attractor.",
      "caption": "Conceptual overview of EoS–PRH: paired linear networks, finite-step Gram-state evolution, retained history versus ongoing relative fluctuations, and sampling or cooling interventions. Geometry differences do not by themselves imply information loss. The illustrated trajectories are schematic.",
      "summary": "Tracing how initialization, learning rates, and noise shape representation alignment in simple networks.",
      "links": [
        {
          "label": "Training trajectories",
          "url": "assets/learning-trajectories.png"
        }
      ]
    },
    {
      "id": "structance",
      "category": "learning",
      "image": "structance-v5-schematic-20261211.png",
      "meta": "AI RESEARCH · LEARNABLE STRUCTURE",
      "title": "Is Python More 'Structured' Than Chinese? A Universal Ruler for Learnable Structure",
      "description": "Small datasets can be memorized. What regularities let a model keep gaining information as more data arrive? We introduce Structance to measure that persistent gain, then compare how different models and corpora reveal different kinds of learnable structure.",
      "question": "Calling one dataset more structured than another is hard to make precise. A small model may fit arbitrary labels simply by memorizing them. We ask whether scaling the dataset while keeping the model and training procedure fixed can separate this finite memorization gain from gains sustained by reusable regularities.",
      "approach": "We train a fresh model at each dataset size and convert its final training loss into bits saved over uniform prediction. Structance is the normalized slope of this gain beyond the memorization-dominated regime. Gated teacher–student tasks calibrate the measure against known structure; architecture comparisons, multi-object images, and cellular automata test how the score depends on what the model can learn. A fixed Transformer probe then compares natural language, mathematical expressions, and source code.",
      "evidence": "In the controlled teacher–student setting, Structance approaches the teacher-label fraction when the rule is learned and random-label gains have saturated. Architecture and labeling controls show that measured structure depends on both model–data fit and target uncertainty. Under the corpus-specific BPE protocol, the 7.36M-parameter Transformer gives Python 0.807, Chinese 0.564, and formal LaTeX expressions 0.818. Corpus mixtures also vary smoothly between their component scores.",
      "boundary": "The scores describe regularity accessible to the chosen observer. Tokenization, the training procedure, the fitting window, and remaining model mismatch affect the estimate. The large-data theory has explicit assumptions; the observed crossover still needs to be checked for each task and protocol.",
      "caption": "Overview of the paper’s measurement framework: memory–structure scaling, known-rule calibration, model–data fitness, and corpus comparison under a fixed Transformer probe. The gain curves and process drawings are schematic. The displayed corpus scores are reported estimates from the paper using corpus-specific BPE tokenizers with vocabulary size 50,257.",
      "status": "Ongoing research",
      "summary": "Measuring learnable structure beyond memorization, with controlled model–data comparisons and a shared probe for code, mathematics, and natural language."
    },
    {
      "id": "architectureiq",
      "category": "research",
      "image": "architectureiq-figure1.png",
      "meta": "AI RESEARCH · TRAINING INTUITION",
      "title": "ArchitectureIQ: On the Measure of Training Intuition",
      "description": "Before running an experiment, researchers usually have a guess about which model or optimizer will work. We built ArchitectureIQ to test whether language models can make these judgments too, and to see where their intuition breaks down.",
      "status": "Research paper",
      "links": [
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2609.39714"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2609.39714"
        }
      ],
      "caption": "Figure 1 from the paper: accuracy on ArchitectureIQ. Model results use the 500-question benchmark; the human result shown uses a 50-question subset.",
      "sections": [
        {
          "heading": "Why test training intuition?",
          "text": "A fair amount of research happens before a training run starts. We look at the data, choose a model, and decide which experiments are worth trying. These choices often rely on experience that is hard to put into words. As language models take on more research work, we wanted to know how much of this judgment they actually have."
        },
        {
          "heading": "How we approached it",
          "text": "We give a researcher or a language model a synthetic dataset and a few training recipes, then ask which recipe will perform best. The answer comes from running the experiments. Synthetic data gives us control over the problem and makes it harder to answer from familiarity with a known benchmark."
        },
        {
          "heading": "What stood out",
          "text": "The models get many questions right, but their choices are not always sensitive to changes in the data. Giving them more time to reason helps surprisingly little. A small collection of explicit lessons helps weaker models more. That leaves a question I find interesting: what would it take to turn a collection of useful training intuitions into knowledge we can reason with?"
        }
      ],
      "paperFigure": true,
      "summary": "Testing whether language models can anticipate which architectures and training recipes will work on unfamiliar data."
    },
    {
      "id": "scaling-insight",
      "category": "research",
      "image": "scaling-insight-figure1.png",
      "meta": "AI RESEARCH · SCIENTIFIC UNDERSTANDING",
      "title": "AI Research Should Scale Insight, Not Just Compute",
      "description": "A better training result does not always tell us what to try next. We study how observing learning dynamics can help researchers form hypotheses, test interventions, and leave behind knowledge that others can use.",
      "status": "Research paper",
      "links": [],
      "sections": [
        {
          "heading": "Where the question starts",
          "text": "After an experiment works, there is often a gap between having a better model and knowing why the change helped. Automating more experiments can leave that gap untouched. We want experiments to produce knowledge that someone else can examine and reuse, with a clear account of where it applies. That knowledge need not be a complete mechanism; a reliable empirical rule can already give the next study a useful starting point."
        },
        {
          "heading": "How we explore it",
          "text": "We start by looking more closely at training itself. The nanoGPT Observable Library records internal quantities across layers and training steps, so we can look for behavior that loss curves miss. OPHIS organizes the next steps: identify a problem in these observations, propose an explanation, and test an intervention. ComfyResearch provides a way to build and share these experiments as executable graphs, including familiar settings such as grokking and edge-of-stability training."
        },
        {
          "heading": "What the experiments give us",
          "text": "One example is an attention-entropy pattern in nanoGPT’s second block that changes with network depth and learning-rate warmup. It raises questions that the usual weight-norm curves do not reveal. In a separate AutoResearch study, OPHIS finds interventions that improve validation performance within a fixed training-step budget. These are early examples. Whether the resulting knowledge transfers, and when the benefit justifies the time and compute spent acquiring it, remain open questions."
        }
      ],
      "caption": "Figure 1 from the paper: a schematic comparison of outcome-driven and insight-guided research. The landscape and paths illustrate the research process; they are not experimental measurements.",
      "paperFigure": true,
      "summary": "Using observations of learning dynamics to form hypotheses, test interventions, and build reusable research knowledge."
    }
  ],
  "notes": [],
  "groups": [
    {
      "id": "ai-for-ai",
      "title": "AI for AI Research",
      "intro": "Learning from training experiments to make better research decisions.",
      "featured": "metamodel",
      "relatedLabel": "My previous and related work",
      "projects": [
        "metamodel",
        "structance",
        "architectureiq",
        "scaling-insight"
      ]
    },
    {
      "id": "physics-world-models",
      "title": "Physics & World Models",
      "intro": "Bringing physical ideas into generation, and testing the physical knowledge models develop.",
      "projects": [
        "world-models",
        "rg4ai"
      ]
    },
    {
      "id": "learning-dynamics-geometry",
      "title": "Learning Dynamics & Geometry",
      "intro": "Minimal models of how optimization and noise shape representations.",
      "projects": [
        "learning-dynamics"
      ]
    }
  ]
};
