---
title: "Quadruped Controller"
excerpt: "An open-source quadruped robot controller<br/><img src='/images/robot.png' width='400' height='470' alt='Quadruped robot platform'>"
collection: portfolio
---

I needed to build a quadruped platform with basic control and estimation capabilities to support my own research. After reading the papers "MIT Cheetah 3: Design and Control of a Robust, Dynamic Quadruped Robot" and "Dynamic Locomotion in the MIT Cheetah 3 Through Convex Model-Predictive Control," I implemented the controller and state estimator described in them. The code is available on [GitHub](https://github.com/ShuoYangRobotics/A1-QP-MPC-Controller).

Based on this work, I recently published [a paper in IEEE Robotics and Automation Letters](/publication/2022-06-14-calibration).

<img src='/images/gifs/kick.gif' width='400' height='226' alt='Quadruped balancing after a kick'>

The videos below show the performance of this controller.
<iframe width="560" height="315" src="https://www.youtube.com/embed/TP46zgruig4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe width="560" height="315" src="https://www.youtube.com/embed/9oR7xTKAK3Q" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
