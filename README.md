[![AE 242 Astrodynamics Labs at San José State University](.github/cover.svg)](https://joseruizloera.github.io/AE242/)

**[Open the interactive labs →](https://joseruizloera.github.io/AE242/)**

Why does a satellite keep missing Earth? How close can a probe fly past a planet? Explore orbital mechanics with interactive simulations, short explanations and problems you can work through by hand.

New to the subject? Start with [why satellites stay in orbit](https://joseruizloera.github.io/AE242/two-body-motion.html#notes), then [change the launch speed](https://joseruizloera.github.io/AE242/two-body-motion.html#lab) and watch what happens.

## Explore by chapter

| Chapter | Interactive lab | Notes | Practice | PDFs |
| :---: | :--- | :--- | :--- | :--- |
| 02 | [Two-body motion](https://joseruizloera.github.io/AE242/two-body-motion.html#lab) | [Notes](https://joseruizloera.github.io/AE242/two-body-motion.html#notes) | [Examples](https://joseruizloera.github.io/AE242/two-body-motion.html#examples) | [Handout](https://joseruizloera.github.io/AE242/two-body-motion.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/two-body-motion-examples.pdf) |
| 04 | [Time of flight](https://joseruizloera.github.io/AE242/time-of-flight.html#lab) | [Notes](https://joseruizloera.github.io/AE242/time-of-flight.html#notes) | [Examples](https://joseruizloera.github.io/AE242/time-of-flight.html#examples) | [Handout](https://joseruizloera.github.io/AE242/time-of-flight.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/time-of-flight-examples.pdf) |
| 05 | [3D orbital elements](https://joseruizloera.github.io/AE242/orbital-elements.html#lab) | [Notes](https://joseruizloera.github.io/AE242/orbital-elements.html#notes) | [Examples](https://joseruizloera.github.io/AE242/orbital-elements.html#examples) | [Handout](https://joseruizloera.github.io/AE242/orbital-elements.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/orbital-elements-examples.pdf) |
| 06 | [Hyperbolic trajectories](https://joseruizloera.github.io/AE242/hyperbolic-trajectories.html#lab) | [Notes](https://joseruizloera.github.io/AE242/hyperbolic-trajectories.html#notes) | [Examples](https://joseruizloera.github.io/AE242/hyperbolic-trajectories.html#examples) | [Handout](https://joseruizloera.github.io/AE242/hyperbolic-trajectories.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/hyperbolic-trajectories-examples.pdf) |
| 07 | [Orbit determination & Lambert targeting](https://joseruizloera.github.io/AE242/iod-lambert.html#lab) | [Notes](https://joseruizloera.github.io/AE242/iod-lambert.html#notes) | [Examples](https://joseruizloera.github.io/AE242/iod-lambert.html#examples) | [Handout](https://joseruizloera.github.io/AE242/iod-lambert.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/iod-lambert-examples.pdf) |
| 07 | [Impulsive maneuvers](https://joseruizloera.github.io/AE242/impulsive-maneuvers.html#lab) | [Notes](https://joseruizloera.github.io/AE242/impulsive-maneuvers.html#notes) | [Examples](https://joseruizloera.github.io/AE242/impulsive-maneuvers.html#examples) | [Handout](https://joseruizloera.github.io/AE242/impulsive-maneuvers.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/impulsive-maneuvers-examples.pdf) |
| 07 | [Relative motion](https://joseruizloera.github.io/AE242/relative-motion.html#lab) | [Notes](https://joseruizloera.github.io/AE242/relative-motion.html#notes) | [Examples](https://joseruizloera.github.io/AE242/relative-motion.html#examples) | [Handout](https://joseruizloera.github.io/AE242/iod-lambert.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/iod-lambert-examples.pdf) |
| 08 | [Interplanetary trajectories](https://joseruizloera.github.io/AE242/patched-conics.html#lab) | [Notes](https://joseruizloera.github.io/AE242/patched-conics.html#notes) | [Examples](https://joseruizloera.github.io/AE242/patched-conics.html#examples) | [Handout](https://joseruizloera.github.io/AE242/patched-conics.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/patched-conics-examples.pdf) |
| 09 | [J₂ orbital perturbations](https://joseruizloera.github.io/AE242/j2-perturbations.html#lab) | [Notes](https://joseruizloera.github.io/AE242/j2-perturbations.html#notes) | [Examples](https://joseruizloera.github.io/AE242/j2-perturbations.html#examples) | [Handout](https://joseruizloera.github.io/AE242/j2-perturbations.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/j2-perturbations-examples.pdf) |
| 10 | [Earth–Moon three-body motion](https://joseruizloera.github.io/AE242/three-body-motion.html#lab) | [Notes](https://joseruizloera.github.io/AE242/three-body-motion.html#notes) | [Examples](https://joseruizloera.github.io/AE242/three-body-motion.html#examples) | [Handout](https://joseruizloera.github.io/AE242/three-body-motion.pdf) · [Worked examples](https://joseruizloera.github.io/AE242/three-body-motion-examples.pdf) |

The Lambert and relative motion labs share the Chapter 7 rendezvous handout and worked examples.

## Working with the files

- Find each lesson, simulation and PDF in its [chapter folder](chapters/).
- The [site folder](site/) holds the homepage, shared styles, navigation and sitemap.
- The [build script](build.py) checks links and copies the files into one folder so existing bookmarks keep working.

<details>
<summary>Preview the site on your computer</summary>

From the repository folder, run these commands with Python 3.9 or newer.

```sh
python build.py
python -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open [the local homepage](http://127.0.0.1:8000/). No packages are required. Edit the files in `chapters/` or `site/`, then rerun the build. Keep filenames unique across chapters. For new lessons, update the homepage and sitemap too.

The [Pages workflow](.github/workflows/pages.yml) publishes the checked site after changes reach `main`.

</details>

---

An independent student resource for SJSU AE 242. [Credits and third-party licenses](site/THIRD-PARTY-NOTICES.txt)
