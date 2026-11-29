---
layout: garden
permalink: /
title: "About Me"
excerpt: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I am the co-founder and CTO of Mondo Robotics, a consumer robot company founded in 2025. Previously, I was a staff humanoid AI/robotics engineer at Tesla, working on the [Optimus](https://www.youtube.com/watch?v=cpraXaw7dyc) robot. Before moving to the Bay Area, I was a PhD student at Carnegie Mellon University (CMU), where I worked in the [Robot Exploration Lab](https://roboticexplorationlab.org/) and the [Biorobotics Lab](http://biorobotics.ri.cmu.edu/index.php) in the [Robotics Institute](https://www.ri.cmu.edu/). My research advisors were Professor [Zachary Manchester](https://www.ri.cmu.edu/ri-faculty/zachary-manchester/) and Professor [Howie Choset](https://www.ri.cmu.edu/ri-faculty/howie-choset/). My PhD research focused on state estimation for legged robots and complex robotic systems.

I obtained my B.Eng. in Computer Engineering and M.Phil. in Electronic and Computer Engineering from the [Hong Kong University of Science & Technology (HKUST)](https://www.ust.hk/) in 2012 and 2015, respectively. During my undergraduate studies, I was the team leader of the HKUST Robotics Team for three years. This team represented Hong Kong in the [ABU Robocon](https://en.wikipedia.org/wiki/ABU_Robocon). During my graduate studies, I was the team leader of the HKUST IARC team in 2014. The team performed very well in the [IARC competition](http://www.aerialroboticscompetition.org/), an aerial vehicle competition with more than 20 years of history. Some of my master's research contributed to the flight control algorithm for DJI's [A3](https://www.dji.com/a3) autopilot.

Before joining CMU, I worked at [DJI](https://www.dji.com/) for five years. It was an honor to work with the company as it changed the world with drone technology. Starting as an algorithm engineer, I became a project technical director, leading the research and development of many well-known drone and robotics products. The projects I was directly involved in include [Inspire 1](https://www.dji.com/inspire-1), [Phantom 3](https://www.dji.com/phantom-3-pro), [Phantom 4](https://www.dji.com/phantom-4), [Matrice 100](https://www.dji.com/matrice100), [Mavic](https://www.dji.com/mavic), and various [robotics products](https://www.dji.com/robomaster-s1). The Matrice 100 research drone platform, developed by my team and me, has been one of the most popular drone research platforms in recent years.


In addition to robotics research, I am also enthusiastic about robotics education. At DJI, I led an educational project called [RoboMaster](https://www.robomaster.com/en-US). Through this project, we created opportunities for students to work on practical robots and be recognized by the broader public. Many well-known international media outlets have covered my work on these projects.

Research Statement
------------------
What would it take for a robot to pick up a cup of water mid-stride? A foundation model might describe how the hand should slow as it approaches the cup, predict how the water will move, and produce either direct robot actions or code for a controller. I call this **physical alignment** when those representations agree closely enough to reproduce the intended behavior on hardware. In this case, either way of controlling the robot should let it keep walking and lift the cup without spilling.

My goal is **general physical alignment** (GPA). I want to know how well a model’s descriptions and predictions match what a robot actually does as the task, the robot’s body, or its surroundings change. I came to this question through my work on the duality between state estimation and control in legged robots. As more roboticists train control policies end to end, I see a renewed role for physics-based methods in testing that alignment. When a model predicts where a robot’s foot will land, I can use the robot’s dynamics to check whether the step is feasible and sensor data to estimate where the foot actually landed.

My open-source control and estimation software is on [GitHub](https://github.com/ShuoYangRobotics).


Robot Gallery
---------------
<img loading="lazy" src='/images/gifs/kick.gif' width='400' height='226' alt='Quadruped balancing after a kick'>
<img loading="lazy" src='/images/gifs/monkey.gif' width='400' height='226' alt='Brachiation robot'>
<img loading="lazy" src='/images/gifs/daisy.gif' width='400' height='224' alt='Daisy hexapod robot'>
<img loading="lazy" src='/images/gifs/snow.gif' width='400' height='225' alt='Legged robot moving through snow'>
<img loading="lazy" src='/images/gifs/combine_highbay_good_stepping_0120.gif' width='400' height='264' alt='Legged robot stepping experiment'>
<img loading="lazy" src='/images/gifs/reaction_wheel_mpc2.gif' width='400' height='225' alt='Reaction-wheel robot control experiment'>
<img loading="lazy" src='/images/gifs/campus_compress.gif' width='400' height='314' alt='Robot experiment on campus'>
<img loading="lazy" src='/images/gifs/go1_wall_touching.gif' width='400' height='225' alt='Go1 quadruped touching a wall'>

## Quadruped Legged Robot Control & Estimation (2020-present)
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/TP46zgruig4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/9oR7xTKAK3Q" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Hexapod Legged Robot Control & Estimation (2019-2020)
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/f3L8R5Vx6Z0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Brachiation Robot (2019)
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/sFB8XxQ0tDo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Quadrotor Control & Estimation (2012-2014)
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/k6MX3KqZq-A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/ZkYrlb8Nj8o" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Ping-Pong Ball Collector (2011)
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/iSqDgWFeXnU" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
