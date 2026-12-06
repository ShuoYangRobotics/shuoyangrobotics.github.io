---
title: Physical Alignment of Foundation Models
permalink: /posts/2026/12/physical-alignment-of-foundation-models/
date: 2026-12-06
read_time: false
tags:
  - robotics
  - ai
  - bilingual
excerpt: From the debate over controller architectures at CoRL 2026 to general physical alignment—and the contributions roboticists can continue to make.
---

In the cool late autumn of November 2026, roboticists from around the world gathered in Austin, Texas, for CoRL, one of the field’s leading research conferences.

A shadow hung over this year’s conference before it even began. Over the past fifty years, robots’ ability to manipulate objects had developed slowly. Roboticists spent forty years getting industrial arms to grasp objects with fixed positions and shapes on production lines, then another ten years working out how to grasp objects of different materials and shapes in laboratories. Yet in just the past three months, OpenAI and Anthropic—companies previously focused on language and video generation models—had demonstrated newly emergent capabilities in their general-purpose models: directly operating robot simulators, generating control programs, and then controlling physical robots.

These capabilities still had their limitations, but the improvement in robot control from GPT-6 Astra to Fable 5.2 was striking. Some roboticists attending CoRL offered a pessimistic prediction: “The general-purpose foundation model companies will solve real-time control for general-purpose robots within six to eight months.”

In this article, I want to share some thoughts that might encourage my colleagues. Even if progress in robot intelligence increasingly depends on the enormous resources of companies such as OpenAI, Anthropic, Google, and Meta, there is still plenty of room for roboticists to make important contributions.

Of course, on the fourth anniversary of ChatGPT’s release, many people have come to realize that superintelligence may replace their work in the not-too-distant future. Roboticists are far from the group facing the greatest disruption. I also have thoughts on how to motivate humanity as a whole, which I will discuss in a separate article.

## 1. The Debate over Controller Architectures

By November 2026, a consensus had emerged on how to organize robot control networks into layers, and the following architecture had been deployed in many systems:

<figure>
  <a href="{{ '/images/posts/physical-alignment/control-hierarchy-en.png' | relative_url }}"><img src="{{ '/images/posts/physical-alignment/control-hierarchy-en.png' | relative_url }}" alt="Figure 1. The three functional layers of robot control" width="3840" height="3456" loading="lazy"></a>
  <figcaption>Figure 1. The three functional layers of robot control. Click to view at full size.</figcaption>
</figure>

System 2 can be implemented by calling the API of a large model in the cloud.

The mainstream approach to System 1 is to train a neural network with 1 billion to 50 billion parameters that generates reference joint-angle trajectories for the robot’s motors or body velocity commands. This is the VLA/WAM technology that has attracted so much attention over the past two years.

After years of development, these approaches have gradually demonstrated strong generalization capabilities. Compared with the cloud models used for System 2, training System 1 is much more accessible to startups. Cloud models now have 3 trillion to 10 trillion parameters and cost hundreds of millions of yuan per month to train. System 1, by contrast, can focus on generating robot actions in real time, reducing model size to 1 billion–50 billion parameters and training costs to around 10 million yuan per month.

System 0 converts System 1’s output into control commands for each motor. It can be implemented through either model-based control or neural-network-based control. For a simple robot, straightforward physical calculations may suffice. To rotate a two-wheeled robot, for example, we can convert a target angular velocity into the speeds of its two wheels—one of the simplest forms of control based on a physical model. A humanoid with more than twenty degrees of freedom, however, requires multivariable control methods such as model predictive control (MPC) or reinforcement learning (RL).

Layering improves interpretability, but there is a more fundamental reason for it: the subsystems operate in different ways and at substantially different frequencies.

Consider the basic navigation problem of moving from point A to point B. A user tells System 2, “Please go to the kitchen.” Based on the language input, images, and memory, System 2 generates a path for the robot and calls the cloud model every few seconds to revise it. System 1 then takes this longer path and generates velocity commands for the next one or two seconds, sending them to the layer below once per second. Finally, System 0 converts those velocity commands into motor commands and sends them to the motors fifty times per second.

Moving down this chain, the models become smaller and their operating frequencies increase. Higher frequencies help the system resist high-frequency noise and disturbances.

Yet, as I noted at the beginning, the progress of GPT-6 Astra and Fable is plain to see. It suggests that System 1 might be absorbed into System 2.

At this year’s CoRL, those who supported using cloud multimodal models for both System 1 and System 2 debated intensely with those who believed System 1 should remain independent. Walking past almost any group of researchers at the venue, you could hear them talking animatedly about System 1 and System 2.

“System 1 being absorbed into System 2” can mean two different things. One is that a general-purpose model directly generates robot actions. The other is that it generates or trains a controller that runs locally on the robot. The latter changes how controllers are developed, but does not necessarily eliminate the function that System 1 performs. Both changes could profoundly affect robotics.

On the afternoon of November 11, CoRL held its closing ceremony. I took a Cybercab to Bass Concert Hall on the UT Austin campus. The weather was mild and sunny, and the Cybercab quietly carried me through Austin’s lively streets. I watched people in cowboy hats walking their dogs, chatting casually, and entering restaurants decorated in a Western style. The concerns weighing so heavily on roboticists seemed to have no effect on them at all.

Professor Ken Goldberg of the University of California, Berkeley, delivered CoRL’s closing address. Unexpectedly, he began with the “aether” that many physicists believed in during the 1880s: after years of research, it turned out not to exist. He then spoke about David Hilbert’s lifelong ambition to establish a formal system for mathematics and Kurt Gödel’s incompleteness theorems of 1931, which revealed limits to formal proof.

His talk stayed with me. During the workshops the next day, I ran into Professor Goldberg in the hallway. I told him how much I had appreciated his discussion of Hilbert and Gödel, and showed him the Beni robot. He seemed surprised and said I was the first person to express that reaction to him. He then went to speak at the Agentic Robotics Workshop.

Given the concerns I described earlier, the Agentic Robotics Workshop drew enormous interest; the room was packed. At the heart of the agentic robotics discussed there was the idea of letting cloud models analyze a task and the characteristics of a robot, construct a simulation of the task, combine traditional robotics algorithms such as planning, forward kinematics, and inverse kinematics, and write an automated program to carry out repetitive tasks. This approach is called code-as-policy.

The model may also call simulators or code-checking tools to verify whether the code can transfer successfully to a real robot. Professor Goldberg’s students presented a new work, Graph-as-Policy, in which a language model generates a graph structure before generating code, helping it organize the program.

After CoRL, I kept returning to Professor Goldberg’s talk, reading some of his earlier papers and books, and thinking about what robotics needs most in this era.

Even if agentic robotics inevitably replaces small System 1 models, robotics will not come to an end. Instead, a research direction requiring much more scientific exploration is emerging—one in which roboticists outside the large model companies can make their mark while advancing the practice of agentic robotics. That direction is physical alignment.

## 2. Physical Alignment

Around 1936, Alonzo Church and Alan Turing, pioneers of theoretical computer science and mathematical logic, independently proposed formal models of “effective computation.” The Church–Turing thesis that developed from this work holds that any computation carried out through effective mechanical steps can be performed by a Turing machine.

More directly relevant to robotics is the later discussion of the physical Church–Turing thesis: can the computations that physical systems perform also be simulated by a universal model of computation? This connects the limits of computation with the physical laws of the real world. Modern electronic computers did not yet exist in Church and Turing’s time. Almost a century later, as diverse robotic systems mature, robotics offers more concrete experimental subjects for studying computational representations of physical processes.

A person can walk past a table, pick up a glass of water without pausing, and keep walking. Other primates can do this too, so performing the action alone is not what demonstrates our intelligence. Our intelligence also lies in our ability to quantify the process.

After performing an action, we can break it down in different ways. We can describe it in language: “When I picked up the glass, my center of mass was over my right foot, and my hand was stationary relative to the glass.” We can try to sketch the sequence on paper from a third-person perspective. We can invoke physical principles: “I tried to accelerate my hand gently to avoid spilling the water.” With more time, we can write something resembling pseudocode: “if the hand and glass are close enough and their relative velocity is small enough, grasp; else adjust the hand’s position and velocity.”

The length of these descriptions and whether they can be produced in real time do not determine whether they are equivalent in terms of the task. The action itself may take only a few seconds, while writing a complete description may take much longer.

One attribute of intelligence, then, is the ability to describe interactions among objects in physical space in several different ways and to make those descriptions “align”: given the necessary background knowledge and observations, one description should allow us to recover the key task-relevant physical information contained in the others. I call this physical alignment. Another person who reads a physically aligned description should also be able to reproduce an action that meets the same task requirements, within some margin of error.

If this alignment applies to robots of any morphology—essentially, multi-rigid-body systems of arbitrary structure with any number of contact points—we can call it general physical alignment (GPA).

Consistency among descriptions alone, however, is not enough to show that a model truly understands the physical world. Imagine two identical-looking glasses on a table, one full of water and the other empty. Their language descriptions, images, and control programs may look very similar, yet picking them up may require different control strategies. If we change a physical condition, the model should, after receiving the necessary observations, respond to that change consistently and in accordance with physics across its different descriptions. General physical alignment therefore also needs to be tested through interactions between robots and the physical world. We should examine not only whether the language, images, code, and actions a model generates correspond to one another, but also whether that correspondence holds when the environment changes and whether it agrees with measured physical outcomes. This is the kind of alignment roboticists can gradually quantify and study through experiments.

NVIDIA’s Jim Fan proposed an intriguing concept called the Physical Turing Test. Suppose your home is a mess after a weekend party. When you return the following evening, everything has been tidied up and dinner is waiting on the table—and you cannot tell whether a person or a robot did the work.

The Physical Turing Test offers an intuitive goal for general-purpose robots. Physical alignment asks what knowledge foundation models need to learn to reach such a goal, and how that knowledge can be preserved across representations such as language, images, programs, and actions. If we can gradually quantify and improve this ability, we may move closer to the future Jim Fan described.

Over the past two years of research on robotics foundation models, we have already seen many attempts at physical alignment. During training, many VLAs do more than generate actions from a backbone model: they add decoders or heads that generate “physical” information such as affordances, object poses, and scene depth. WAMs, which attracted considerable attention in early 2026, emphasize predicting future visual features or frames. This supervision can also be viewed as a form of physical alignment. NVIDIA’s Cosmos model likewise explicitly emphasizes physical alignment at different levels in its training.

<figure>
  <a href="{{ '/images/posts/physical-alignment/vla-wam-outputs-en.png' | relative_url }}"><img src="{{ '/images/posts/physical-alignment/vla-wam-outputs-en.png' | relative_url }}" alt="Figure 2. Shared representations and multiple task outputs in VLA and WAM models" width="4000" height="3000" loading="lazy"></a>
  <figcaption>Figure 2. Shared representations and multiple task outputs in VLA and WAM models. Click to view at full size.</figcaption>
</figure>

Neither VLAs nor WAMs have truly delivered on their remarkable promises. In my view, the reason is that neither has developed sufficiently comprehensive physical alignment. The additional decoders and heads described above provide only limited supervision under constraints on computing resources and model size. The information they generate cannot fully represent actions and their physical effects.

For example, a WAM can predict future observations from a robot’s camera, but cannot reconstruct the complete surrounding scene as the robot interacts with objects, or predict future camera observations from an arbitrary viewpoint. Physical alignment requires stronger supervision, as well as broader prior knowledge of language, images, and interaction processes.

We have seen stronger physical alignment capabilities in general-purpose foundation models. GPT-6 and Claude Fable 5, for example, can generate an image directly, or write code that produces an image through image editing. This can be viewed as alignment between two ways of describing the same thing. Similarly, using a general-purpose model to control a robot requires alignment among different descriptions of the control task. Code-as-policy can help us evaluate and quantify the physical alignment capabilities of models such as Astra and Fable.

For example, we could ask a model to generate a video of a simple pendulum, write a program that simulates its motion, and predict how its period would change if its length doubled. If these different descriptions respond consistently and correctly to the same change in a physical condition, we have more convincing evidence of physical alignment than merely generating similar-looking images.

During CoRL, one of my PhD advisors, Professor Guanya Shi of CMU, demonstrated their recently developed Embodied First Exam. This evaluation suite contains 1,156 robot motion tasks ranging from easy to difficult, including highly dynamic and challenging scenarios such as humanoid soccer and aerial manipulation with a drone-mounted arm. In some evaluation settings, AI agents primarily use code-as-policy to solve these tasks. On embodied-first-exam.ai, you can open a task and inspect the agent’s actions—for example, [this task](https://www.embodied-first-exam.ai/run/?r=robocasa-gr1-bottle-to-cabinet-close-i00-standard--gqk3rjh).

Code-as-policy is also the main execution approach used by leading agents on the recent RoboDojo robotics benchmark. These models’ rankings in robot task completion happen to match the ordering of their capabilities on benchmarks in other domains.

Still, code-as-policy is not necessarily the sole ultimate form of control. Critics point out that these policies are often generated after minutes or even hours of reasoning about a scene, rather than in real time. Embodied First Exam even has a mode that lets a model pause the simulator and revise its code based on intermediate results. In the real world, a model cannot pause time to think.

But generating a control program and executing it are two different things. As the work *Pixel Code Policy*, discussed below, demonstrates, a model may take a long time to generate a control program, while the resulting program can run locally on the robot at high frequency. The real question is whether the model can regenerate or revise the program quickly enough when environmental changes exceed what the existing program can handle.

From the perspective of improving physical alignment, I see code-as-policy as both a way to output robot actions and a form of supervision for the model. We should choose an execution approach according to a task’s requirements for real-time performance, robustness, and generalization. Consider the following structure:

<figure>
  <a href="{{ '/images/posts/physical-alignment/execution-paths-en.png' | relative_url }}"><img src="{{ '/images/posts/physical-alignment/execution-paths-en.png' | relative_url }}" alt="Figure 3. Two robot execution paths from the same model" width="1600" height="1500" loading="lazy"></a>
  <figcaption>Figure 3. Two robot execution paths from the same model. Click to view at full size.</figcaption>
</figure>

Just as a person can perform an action and also describe it, we would like a general-purpose model to find an explicit or implicit representation of any robot’s interaction with the physical world over a finite period. From that representation, the model could generate the actions the robot should execute—path A in the diagram—or describe the whole process through code-as-policy—path B. The two outputs should produce behavior that is equivalent in terms of task requirements and key physical constraints, and that responds appropriately within a specified range of disturbances. They need not produce identical joint trajectories.

Even as supervision, code-as-policy remains incomplete in many ways. As early as *Code as Policies* in 2023, researchers noted that a program’s capabilities are limited by the perception and control APIs available to it. The system assumes that the user’s task is feasible, yet cannot determine whether the generated policy is correct before executing it.

Astra and Fable call simulators to validate programs. Professor Goldberg’s team’s Graph-as-Policy organizes perception, planning, and control modules into a graph with explicit interfaces, data dependencies, and execution relationships. Checking the graph’s structure and connections provides a degree of static structural and interface validation. Perhaps this was what Professor Goldberg had in mind when he spoke about Hilbert and Gödel. These methods, however, still depend on simulation-based validation.

Even a brief consideration reveals several pressing questions:

1. How can we formally verify code-as-policy? Under explicit physical assumptions and bounds on perception errors and disturbances, which properties of a generated controller can be proved without validation in a simulator? How can guarantees from different modules be composed?

2. At what level of detail should code-as-policy operate? Should the code include small neural networks such as CNNs to process visual sensor data, or call vision models such as SAM? [*Pixel Code Policy*](https://arxiv.org/abs/2611.40331), released on November 30, 2026, shows that, given expert demonstrations consisting of images and corresponding robot motion data, a coding agent can generate control code that invokes no neural networks at execution time. Leaving existing neural networks unused may seem to waste accumulated knowledge, but it also makes the control logic more explicit and easier to analyze.

3. How can we ensure that code-as-policy bridges the gap between simulation and reality—the sim-to-real gap?

4. How can the process data from solving problems through code-as-policy become training data that improves general-purpose models? Which parts of the process should we record?

In my view, perhaps the most valuable research opportunity in code-as-policy is its potential to provide a new form of training data for future foundation models. In behavior cloning, we collect images, robot states, and actions during task execution, then use them to train a model. When a general-purpose model tries to solve the same problem through code-as-policy, it produces much more information along the way: how it decomposes the task, judges geometric relationships and contact states, selects control algorithms, identifies causes of failure through simulation, and revises the program.

We can use these recordable, inspectable intermediate steps as training data, together with the final program and the results of executing it in the physical world. The same interaction between a robot and its environment would then carry multiple related forms of supervision: language, images, physical parameters, programs, and actions. We need to study how to organize this information, verify its correctness, and use it to improve foundation models’ physical alignment. Failed programs and mistaken judgments can also be recorded alongside their execution results and subsequent corrections, providing valuable counterexamples.

The knowledge roboticists have accumulated over decades has a new role here. We can help models describe physical problems more accurately, find more sensible ways to solve them, and turn these validated experiences into training data for the next generation of models.

Along these directions, the entire robotics community still has an important role to play.

First, today’s roboticists—especially “traditional” roboticists—can contribute to evaluating and improving models’ physical alignment even without working at a company such as OpenAI or Anthropic or having access to enormous resources.

From a traditional roboticist’s perspective, the term code-as-policy is almost amusing: for the past fifty years, every robot controller has been written line by line in code. Every robotics textbook emphasizes the relationship between algorithms and physics, and those algorithms must be implemented in code. We can now draw on that traditional knowledge to find better forms of code-as-policy and test models’ physical alignment. Every one of us can design an evaluation suite like Embodied First Exam.

Roboticists familiar with traditional planning and control techniques such as A*, Kalman filtering, and MPC are well placed to assess the efficiency and quality of model-generated code-as-policy, and to help models generate better controllers through formal reasoning and proof.

Second, researchers in industry and academia can continue training models while substantially reducing the number of GPUs they need. If open-source models become increasingly capable of physical alignment, we can update an action expert for our robot tasks instead of updating the entire model. The capability we focus on supervising is physical alignment: the action expert’s training data comes from executing code-as-policy in simulation or on real robots.

Even as backbone models improve, post-training may let a system combining a backbone and an action expert outperform direct control by the backbone in execution efficiency, success rate, and robustness on particular robots or tasks. This is a research goal that needs experimental validation. General-purpose model companies may make everyone more effective at solving robot tasks rather than bringing robotics to an end.

More importantly, the value of training methods explored on smaller models does not necessarily disappear when the next generation of general-purpose models surpasses those models. Suppose a university lab trains a 5-billion-parameter model and discovers that a particular form of supervision involving contact states, task progress, or physical constraints substantially improves generalization to unfamiliar environments. If the lab then shows that the method transfers across model sizes and architectures, the contribution extends far beyond that particular 5-billion-parameter model.

We may lack the computing resources to train the next general-purpose foundation model, but we can conduct experiments within our means to discover what the next generation should learn and how it can learn those things better. This remains highly valuable scientific research, and an endeavor in which the whole robotics community can participate.

Third, hardware matters more than ever. Beyond basic wheeled dual-arm systems, optimal hardware designs have yet to converge, from dexterous hands to bipedal humanoids. Even a two-wheeled legged system such as Beni could gain an arm or a longer neck to interact with its environment in more ways. General physical alignment requires foundation models to encounter interaction data from a wider variety of robots, especially data generated during deployment on real hardware.

Although AI models can already assist with parts of the design process, actually building hardware still requires human effort and craftsmanship. We should build more innovative robots that interact with the environment in novel ways, and use them to explore the limits of models’ physical alignment.

The best paper at CoRL 2026 was Supermimic. I have known its author Qiayuan Liao for many years. Early in his career, he spent a great deal of time building his own hardware, starting with the motors: competing in mobile robotics as an undergraduate, then developing the Berkeley Humanoid during his PhD. As an undergraduate, he often shared his interesting mechanical designs with me. I could readily understand his joy, because I had experienced the same pleasure competing in robotics at university ten years earlier.

The faint vibration of a motor running in your palm, the unusual sensation of your fingertips brushing over components of different heights on a circuit board—these are experiences AI can never take away from us.

General physical alignment is therefore a direction that will shape the fate of robotics over the next few years, and the knowledge we have accumulated over so many years can all find a use in it. Robotics will surely enter a new golden age with the development of general-purpose models. Through our own work, we also have an opportunity to deepen and extend the understanding of the world’s computability developed by pioneers of computer science such as Church and Turing. All of this is tremendously exciting.

## An AI Research Prompt for Readers

> Assume you are a robotics PhD student at the University of California, Berkeley. Consider this article alongside the source code for Supermimic and Embodied First Exam. Research code-as-policy in depth, reflect on the idea of physical alignment proposed here, and suggest several feasible research directions.
