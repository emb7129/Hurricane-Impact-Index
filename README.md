# Hurricane Threat Index — Meteo 473

> Replace every bracketed placeholder before submitting. This file is a TEMPLATE; rename to `README.md` in your repository.

## Team

| Group member | Role and specific contributions |
|---|---|
| [Ethan Buck] | [Data processing, validation, plotting...] |
| [Leland Walkley] | [Index methodology, JS interaction...] |

## Purpose and audience

### Meteorologists, the general public, and emergency management are the intended audiences. The purpose of this project is to help emergency managers and meteorologists identify threats more easily and give the general public a good way to hurricane threats and inform decision making at all levels.

## Method

- **Model / dataset:** [GFS / Init: 2021-08-26]
- **Variables and units:** [Wind speed (and their components)], [Precipitable water], [Wind gusts], [CAPE (Convective Available Potential Energy]
- **Index function:** [`meteo473/473_fa26_group9/threat_index.py` + Each variable is roughly weighted like so: 60% wind threat score (weighted 70% of sust wind speed and 30% gusts), 30% moisture threat (PWAT), and lastly 10% CAPE. ]
- **Scale interpretation:** [A high value of over ~75 generally indicates a major hurricane of some sort, while values closer to the 30-60 can represent more mild tropical cyclones and even other types of systems can pull values of this level.]
- **Limitations:** [Our method does not capture a storm surge threat, and the formula itself is not exactly selected by historical threats but more so by choice. The index has not been tested on a large number of historical events either. As such it's accuracy has not been verified to a satisfactory level for widespread use.]

## Results

[One high end result produced was is near when Hurricane Ida was making landfall on the 29th of August in the United States, with index values reaching close to 100 or perhaps maxing out the scale. A more low end result produced by the index was produced perhaps by the precursor system of Hurricane Nicholas, about a week after Huricane Ida made landfall in the United States with values approaching no more than 60 on the index. You'll see each scenario in the images below.]

![Hurricane_Ida](threat_090.png)
![Low end threat](threat_228.png)

## How to reproduce

1. Set up [Use a python conda environment with numpy, xarray, matplotlib, pandas, herbie, and cartopy installed].
2. Obtain [model, source, initialization, variables, access instructions] and save to `data/` locally. **Do not upload large GRIB/NetCDF data.**
3. Run [`python path/to/your_processing_script.py`] to create local data outputs.
4. Run [`python path/to/your_plot_script.py`] to create images for all forecast lead times.
5. Place images at `website/images/` (or [your chosen relative path]) and open `website/index.html` in a browser.

## Repository organization

| Path | Purpose |
|---|---|
| `website/` | HTML / CSS / JavaScript and final displayed PNGs |
| `scripts/` | Code for calculating the index and exporting plots |
| `notebooks/` | Explanatory and evaluation notebooks |
| `docs/` | Methods, evaluation, accessibility and disclosures |
| `data/` | Local model files only; ignored by GitHub |

## Collaboration and AI use

- See `AI_DISCLOSURE_AND_CONTRIBUTIONS.md` for individual responsibilities, examples of tests performed, and use of AI tools.
- Each member contributed through their own GitHub account using the repository web interface. [Link to visible contributions or commit history.]

## Site / code links

- Website: [actual public URL]
- GitHub repository: [actual URL]

## License

MIT License

Copyright (c) 2026 emb7129

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
