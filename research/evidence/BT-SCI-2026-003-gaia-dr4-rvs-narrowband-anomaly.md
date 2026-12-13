# BT-SCI-2026-003 | Gaia DR4 narrowband RVS anomaly candidate

Status: YELLOW — SOURCE CLAIM INTAKE; ARCHIVAL REPRODUCTION AND INDEPENDENT VERIFICATION NOT PERFORMED  
Recorded: 2026-12-13  
Lane: existing cross-disciplinary science research; no new lane  
Owner: human repository owner for admission, review routing, and disposition  
Consequence: scientific interpretation and possible public claims; no operational or institutional consequence authorized  
Stop path: withhold artificial-origin, extraterrestrial-intelligence, and civilization claims unless independently supported; human owner may pause, correct, or close the record  
Reversibility: append dated corrections and counterevidence; preserve original intake and prior dispositions

## 1. Intake and provenance

**Candidate:** Gaia DR4 source ID `6840450861648293504`  
**Cross-identifications supplied:** TYC 5808-328-1; RAVE J215812.8-135411; ALLWISE J215812.80-135410.9; TIC 425039719  
**Coordinates supplied:** RA 329.553383°, Dec −13.903026°  
**Distance and magnitudes supplied:** 343.3 pc; G = 11.005; G_RVS = 10.234  
**Claimed feature:** two narrow emission-like excursions near 865.68 nm in observations dated 2016-11-14 and 2016-12-31, separated by 46.8 days.

Intake material is a copied X post supplied in conversation. The original X permalink, author identity, edit history, and original attached analysis files were not supplied. The post points to [Skydex report 975](https://skydex.org/pr/975); that URL could not be retrieved by the research interface during this intake. The contents of that report are therefore treated as author-supplied claims, not as independently inspected evidence.

The post states that Gemini Neon in Antigravity was used as the primary analysis tool. This is provenance reported by the post, not independently established model/run provenance. Prompts, complete outputs, model/version identifiers, scripts, query logs, source exports, intermediate files, and hashes were not supplied.

**No independent query of Gaia DR4, retrieval of the candidate's epoch spectra, reproduction of the 628,969-star scan, or reproduction of the stated Monte Carlo analysis was performed for this record.**

## 2. Claims preserved as claims

The source post reports:

- Two narrow features in the candidate's Gaia RVS epoch spectra, approximately 46.8 days apart, with reported excursions of roughly 25% and 35% above the local stellar signal at the cited wavelength.
- A claimed stellar-rest-frame wavelength near 865.68 nm and close agreement between the two detections after barycentric correction.
- Different Gaia fields of view, detector locations, and wavelength-pixel positions for the two observations.
- A cosmic-ray comparison over a reported 67,450-star sample and 100,000 Monte Carlo trials, with reported joint-match probabilities of 0.38% and 0.23% under different matching criteria.
- Temporal clustering in late 2016, with no reported comparable detections in other observing seasons.
- A proposed connection between the wavelength and GaAs/AlGaAs diode-laser power beaming, with proposed laser-power and aperture estimates.
- Rejection of several natural, solar-system, and instrumental alternatives.
- A proposed interpretation involving artificial laser power transfer or laser-sail propulsion.

These figures and interpretations remain **SOURCE-REPORTED / NOT REPRODUCED**. They must not be restated as independently verified measurements.

## 3. Gaia DR4 processing constraint: critical to the proposed falsifier

The official Gaia DR4 documentation establishes that the public `rvs_epoch_spectrum` product is a **transit-level combined spectrum**, not a release of the three underlying individual CCD spectra.

For each transit, up to three CCD spectra are normalized, interpolated to a fixed 846–870 nm wavelength grid with 0.025 nm steps, and averaged. The public product records fields including `combined_ccds`, `deblended_ccds`, `combined_ccd_in_index`, and a contamination flag. The companion `rvs_transit_description` product provides per-CCD metadata, including validity, invalidation reason, status, whether a CCD was used in the combine, and CCD observation times.

The DR4 processing documentation explicitly states that the three normalized CCD spectra are combined into one epoch spectrum and that the individual CCD spectra are not part of the DR4 release.

Primary documentation:
- [Gaia DR4: Epoch data products](https://gea.esac.esa.int/archive/documentation/GDR4/Data_processing/chap_cu6spe/sec_cu6spe_intro/ssec_cu6spe_epochdataprod.html)
- [Gaia DR4: Single-transit analysis](https://gea.esac.esa.int/archive/documentation/GDR4/Data_processing/chap_cu6spe/sec_cu6spe_procsteps/ssec_cu6spe_sta.html)
- [Gaia DR4: rvs_epoch_spectrum data model](https://gea.esac.esa.int/archive/documentation/GDR4/Gaia_archive/chap_datamodel/sec_dm_spectroscopy/ssec_dm_rvs_epoch_spectrum.html)
- [Gaia@AIP: Data Delivery Service](https://gaia.aip.de/cms/services/data-delivery-service/)

**Implication:** the public combined epoch spectra cannot, by themselves, demonstrate that all three individual CCDs independently recorded the feature. The proposed six-recording test is a sensible discriminating experiment only if the relevant single-CCD spectra can actually be obtained from an authorized DPAC/CU6 source. Their availability, custody, calibration state, and release status must be confirmed by the data custodian. Do not describe these as publicly downloadable DR4 products.

The public data model also documents a fixed 0.025 nm grid and barycentric-frame processing. Any claim of sub-grid wavelength agreement, independent pixel placement, or independent detector confirmation must be reconstructed from the actual underlying measurement products and the exact processing history. A comparison of already resampled public epoch spectra is not an independent raw-pixel test.

## 4. First unsupported inferential arrows

Keep the following transitions separate. Current disposition is **UNRESOLVED** unless otherwise stated.

1. Copied X post → authentic, complete original post and attributable author.
2. Post's stated source ID and transit dates → correct Gaia DR4 source and exact epoch records.
3. Published epoch spectra → correctly extracted and calibrated features at the claimed amplitudes and wavelengths.
4. Two reported epoch features → two independent astrophysical emissions rather than processing, background, detector, or sampling effects.
5. Barycentric wavelength agreement → a physically meaningful stellar-rest-frame line, after accounting for wavelength calibration, interpolation, binning, and correlated processing.
6. Cosmic-ray comparison and Monte Carlo outputs → calibrated false-alarm probability that includes the complete search and selection process.
7. Temporal clustering → a statistically significant burst process rather than a post-selected time window or observing-selection effect.
8. Feature near 865.68 nm → a specifically diagnostic match to a technological laser system rather than a broad or post-selected engineering coincidence.
9. Artificial optical emission → extraterrestrial technology, a spacefaring civilization, power beaming, or laser-sail propulsion.

The first presently unsupported arrow is **1** because the original post and analysis package were not supplied. The first scientific arrow requiring immediate archival settlement is **2–3**.

## 5. Critical review questions and possible failure modes

### A. Spectral product and detector independence

- Confirm the exact Gaia DR4 source identifier, transit identifiers, observation times, fields of view, and epoch-spectrum array indices.
- Retrieve the public combined epoch spectra and all associated quality/contamination metadata.
- Determine the actual `combined_ccds` value for each candidate transit and whether any CCD samples were masked, missing, or excluded.
- Ask DPAC/CU6 whether the underlying single-CCD spectra or raw detector-level products can be made available for these transits. Record the custodian, product version, calibration state, access restrictions, and chain of custody.
- Do not infer three independent detections from one combined spectrum.
- Reproduce the wavelength solution and barycentric correction from documented inputs. Distinguish a fitted line centroid from the fixed wavelength-grid sample locations.

### B. Instrumental and background alternatives

- Inspect all available per-CCD validity, status, contamination, background, and processing metadata.
- Investigate the reported Venus proximity for the 2016-12-31 observation against the actual scan geometry and Gaia stray-light/background records.
- Compare other stars observed in the same scan, field of view, detector configuration, and relevant CCD regions.
- Test whether a localized artifact, background excursion, saturation, deblending issue, interpolation behavior, or calibration residual could create the observed shape.
- Preserve a competing explanation even if it does not explain both observations.

### C. Statistical calibration

- Obtain the complete source list, all 42 candidate-star visits, all 628,969 searched sources, exact inclusion/exclusion rules, and the full cosmic-ray event catalogue used.
- Preserve source code, random seeds, trial definitions, null model, and intermediate outputs for the 100,000 Monte Carlo trials.
- Reproduce the stated 0.38%, 0.23%, and 5.7% quantities independently.
- Establish whether the wavelength, time window, amplitude threshold, line width, shape metric, comparison population, and target star were selected before or after inspection.
- Account for the look-elsewhere effect across stars, visits, wavelengths, time separations, line widths, and alternative selection criteria.
- Test sensitivity to correlated errors, instrument-level systematics, and the fact that the candidate was selected from a large search.
- Report both the pre-specified test and exploratory/post-selection analysis, if both exist. Do not combine their probabilities as though they were independent.

### D. Technological interpretation

- Establish the wavelength distribution and efficiency curve across the entire relevant Gaia RVS band, not just the selected wavelength.
- Compare the claimed 865.68 nm feature with the width, wavelength calibration uncertainty, and sampling of the actual Gaia products.
- Verify the cited GaAs theoretical and laboratory efficiency figures from primary engineering literature and determine whether the claimed match is discriminating.
- Recalculate the laser power/aperture estimates with explicit assumptions about beam divergence, distance, source spectrum, duty cycle, line width, transmission, and detector response.
- Treat a technically plausible engineered source as a hypothesis, not an identification.
- Do not infer power beaming, propulsion, or civilization from wavelength coincidence alone.

## 6. Minimum independent settlement sequence

| Order | Test | Required evidence | Status |
|---|---|---|---|
| 1 | Verify source and transit identity | Gaia DR4 query results, exact epoch rows, transit metadata | NOT TESTED |
| 2 | Reconstruct public spectra | Original downloaded arrays, quality flags, extraction script, hashes | NOT TESTED |
| 3 | Establish CCD-level availability | Written DPAC/CU6 product/access confirmation and custody details | NOT TESTED |
| 4 | Audit detector and background behavior | Per-CCD records if available; same-scan controls; Venus/background analysis | NOT TESTED |
| 5 | Reproduce statistical claims | Complete code, inputs, seeds, trial logs, independent rerun | NOT TESTED |
| 6 | Independent archival review | Reviewer not responsible for original analysis; documented objections and disposition | NOT TESTED |
| 7 | Independent observatory confirmation | Separate instrument, raw spectra, calibration, matched controls | NOT TESTED |
| 8 | Test artificial-origin hypothesis | Repeated, independently confirmed, diagnostically artificial signature | NOT TESTED |

The minimum useful next action is a **read-only archival reconstruction**. No telescope allocation, public claim of discovery, external contact, or resource commitment is authorized by this record.

## 7. Omissions and adversarial review

Before any public promotion, reviewers should ask:

- Was the candidate selected after inspecting the entire archive, and were all attempted targets and thresholds retained?
- Does the analysis compare the candidate with stars observed under the same instrument and environmental conditions?
- Are the two features statistically independent after accounting for common calibration, resampling, pipeline, and scan-level effects?
- Is the alleged line wavelength specified independently of the candidate's observed value?
- Are there independent raw CCD data, or only combined transit-level products?
- Does the proposed GaAs match distinguish this wavelength from other wavelengths in the instrument's band?
- Could a non-cosmic-ray instrumental artifact explain the line profile?
- Are the proposed radio and optical observation windows calculated from verified target visibility, instrument constraints, and current scheduling rules?
- Are claims about future Gaia DR5 transits tied to an official data product, release schedule, and accessible archive rather than assumed availability?

Positive controls are required: known emission-line sources, injected synthetic narrow features, ordinary stars from matched scans, and known contamination cases. Negative results and failed retrievals must be retained.

## 8. BoundaryTitan disposition

**Signal:** two narrowband optical features reported in Gaia DR4 epoch spectra for source 6840450861648293504.  
**Lane:** existing cross-disciplinary science research.  
**Documented record:** Gaia DR4 provides transit-level RVS epoch spectra; the official documentation describes combination of up to three CCD spectra onto a 0.025 nm grid and separately documents per-CCD transit metadata.  
**Bounded inference:** the reported candidate is suitable for archival reanalysis if source/transit identity and data access are confirmed.  
**Open question:** whether the reported features are astrophysical, instrumental, or processing artifacts.  
**Σ₁ / Σ₂ split:** Σ₁ detects and characterizes a spectral anomaly; Σ₂ does not authorize an extraterrestrial or technological conclusion.  
**Claimed authority:** the source post's interpretation that natural explanations have been ruled out and an advanced civilization is a likely explanation.  
**Actual authority:** none conferred by the data, model output, statistical result, or this repository record.  
**Claimed brake:** claimed exclusion of cosmic rays and other alternatives.  
**Actual brake:** independent detector-level evidence, independent calibration, reproducible statistics, and external observatory confirmation.  
**Proof gap:** original source package, independent data retrieval, raw/single-CCD availability, calibration reconstruction, statistical reproduction, and independent review.  
**Owner:** human BoundaryTitan repository owner for review admission and disposition.  
**Consequence:** scientific/public interpretation only; no telescope time, outreach, publication, or institutional action authorized.  
**Reversibility:** this research record is append-correctable; public claims and resource commitments require separate human review.  
**Who can still say no:** human owner; independent reviewers may reject the framing or evidence.  
**Gate:** YELLOW — retain as an unverified candidate; narrow to archival reconstruction.  
**Next bounded action:** independently retrieve the public epoch spectra and metadata; request confirmation from the responsible Gaia data custodian about availability of individual CCD-level records.

No independent reproduction, specialist review, telescope observation, or scientific certification is claimed. No doctrine or runtime code is changed.

**Σ₂:** A wavelength coincidence is a signal to investigate, not permission to conclude. The machine can help find the anomaly; it cannot certify its origin.

Freeze the evidence. Never freeze the search.  
**CAN ⊬ MAY. ⚒️**
