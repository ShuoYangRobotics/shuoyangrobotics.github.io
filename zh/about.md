---
layout: garden
title: 关于我
permalink: /zh/
author_profile: true
excerpt: 我的机器人研究、创业经历与真机实验。
---

我是妙动科技（Mondo Robotics）的联合创始人兼首席技术官。这是一家成立于 2025 年的消费机器人公司。此前我在特斯拉担任人形机器人 AI 与机器人技术的 Staff 工程师，参与 [Optimus](https://www.youtube.com/watch?v=cpraXaw7dyc) 的研发。来到湾区之前，我在卡内基梅隆大学（CMU）[机器人研究所](https://www.ri.cmu.edu/)攻读博士，在[机器人探索实验室](https://roboticexplorationlab.org/)和[仿生机器人实验室](http://biorobotics.ri.cmu.edu/index.php)开展研究。我的导师是 [Zachary Manchester](https://www.ri.cmu.edu/ri-faculty/zachary-manchester/) 教授和 [Howie Choset](https://www.ri.cmu.edu/ri-faculty/howie-choset/) 教授。我的博士课题是足式机器人和复杂机器人系统的状态估计。

我于 2012 年和 2015 年在[香港科技大学](https://www.ust.hk/)分别获得计算机工程学士和电子与计算机工程哲学硕士学位。本科期间，我连续三年担任港科大机器人队队长，代表香港参加[亚太广播联盟机器人大赛](https://en.wikipedia.org/wiki/ABU_Robocon)。读研期间，我在 2014 年带领港科大 IARC 队，在已有二十多年历史的[国际空中机器人大赛](http://www.aerialroboticscompetition.org/)取得佳绩。我的部分硕士研究成果应用到了大疆 [A3](https://www.dji.com/a3) 飞控的算法中。

加入 CMU 之前，我在[大疆](https://www.dji.com/)工作了五年。很荣幸能参与这段用无人机技术改变世界的历程。我从算法工程师做起，后来担任项目技术负责人，带队研发无人机和机器人。我直接参与过的产品包括 [Inspire 1](https://www.dji.com/inspire-1)、[Phantom 3](https://www.dji.com/phantom-3-pro)、[Phantom 4](https://www.dji.com/phantom-4)、[Matrice 100](https://www.dji.com/matrice100)、[Mavic](https://www.dji.com/mavic) 和多款[机器人产品](https://www.dji.com/robomaster-s1)。我和团队开发的 Matrice 100 曾是广受欢迎的无人机科研平台之一。

除了研究，我也热爱机器人教育。在大疆，我负责过 [RoboMaster 机甲大师](https://www.robomaster.com/en-US) 教育项目。我们为学生创造动手造机器人的机会，也让更多人看到了他们的作品。多家国际媒体报道过我在这些项目中的工作。

## 研究方向

机器人怎样才能一边走路，一边端起一杯水？基础模型可以用语言描述手靠近杯子时该怎样减速，预测杯里的水会怎样晃动，也可以直接给出机器人动作，或者写出一段控制程序。我把这些表达与实际动作之间的一致性称为**物理对齐**。拿这杯水来说，无论让机器人执行模型给出的动作，还是运行它写的程序，都应该能让机器人继续走、把杯子端起来，水也不洒。

我的研究目标是**通用物理对齐**（general physical alignment，GPA）。我想弄清楚，当任务、机器人构型或周围环境发生变化时，模型对动作的描述和预测是否仍与机器人的实际表现一致。这个问题源于我对足式机器人状态估计与控制之间对偶关系的研究。如今，越来越多的研究者用端到端学习来训练控制策略。在我看来，要检验这些策略的物理对齐程度，基于物理模型的经典方法又有了用武之地。比如，当模型预测机器人下一步的落脚点时，我可以用动力学模型判断它能否迈出这一步，再根据传感器数据估计它的脚实际落在了哪里。

我的控制与估计软件已在 [GitHub](https://github.com/ShuoYangRobotics) 开源。

## 机器人影像

<img loading="lazy" src='/images/gifs/kick.gif' width='400' height='226' alt='四足机器人受到踢碰后保持平衡'>
<img loading="lazy" src='/images/gifs/monkey.gif' width='400' height='226' alt='摆臂攀爬机器人'>
<img loading="lazy" src='/images/gifs/daisy.gif' width='400' height='224' alt='Daisy 六足机器人'>
<img loading="lazy" src='/images/gifs/snow.gif' width='400' height='225' alt='足式机器人在雪地中行走'>
<img loading="lazy" src='/images/gifs/combine_highbay_good_stepping_0120.gif' width='400' height='264' alt='足式机器人迈步实验'>
<img loading="lazy" src='/images/gifs/reaction_wheel_mpc2.gif' width='400' height='225' alt='反作用飞轮机器人控制实验'>
<img loading="lazy" src='/images/gifs/campus_compress.gif' width='400' height='314' alt='校园中的机器人实验'>
<img loading="lazy" src='/images/gifs/go1_wall_touching.gif' width='400' height='225' alt='Go1 四足机器人触墙实验'>

## 四足机器人的控制与状态估计（2020 年至今）
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/TP46zgruig4" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/9oR7xTKAK3Q" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 六足机器人的控制与状态估计（2019–2020）
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/f3L8R5Vx6Z0" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 摆臂攀爬机器人（2019）
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/sFB8XxQ0tDo" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 四旋翼飞行器的控制与状态估计（2012–2014）
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/k6MX3KqZq-A" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/ZkYrlb8Nj8o" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## 乒乓球收集机器人（2011）
<iframe loading="lazy" width="560" height="315" src="https://www.youtube.com/embed/iSqDgWFeXnU" title="机器人实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
