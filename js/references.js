// Kaynak kayıtları (dilden bağımsız). Metinde [@anahtar] ile kullanılır.
// { anahtar: { text, url? } }  url yalnızca http(s):// ile başlarsa link olur.
export const REFERENCES = {
  aasm2014: {
    text: "American Academy of Sleep Medicine (AASM). (2014). International Classification of Sleep Disorders (3rd ed.). Darien, IL: AASM.",
    // Kitap, DOI yok. Bilerek link verilmedi.
  },
  bargiotas2019: {
    text: "Bargiotas, P., et al. (2019). The Swiss Narcolepsy Scale (SNS) and its short form (sSNS) for the discrimination of narcolepsy in patients with central disorders of hypersomnolence. Journal of Neurology, 266, 2137-2143.",
    url: "https://doi.org/10.1007/s00415-019-09365-2",
  },
  bassetti2021: {
    text: "Bassetti, C. L. A., et al. (2021). European guideline and expert statements on the management of narcolepsy in adults and children. European Journal of Neurology, 28(9), 2815-2830.",
    url: "https://doi.org/10.1111/ene.14888",
  },
  bonvalet2017: {
    text: "Bonvalet, M., Ollila, H. M., Ambati, A., & Mignot, E. (2017). Autoimmunity in narcolepsy. Current Opinion in Pulmonary Medicine, 23(6), 522-529.",
    url: "https://doi.org/10.1097/MCP.0000000000000426",
  },
  dauvilliers2007: {
    text: "Dauvilliers, Y., Arnulf, I., & Mignot, E. (2007). Narcolepsy with cataplexy. The Lancet, 369(9560), 499-511.",
    url: "https://doi.org/10.1016/S0140-6736(07)60237-2",
  },
  dauvilliers2025: {
    text: "Dauvilliers, Y., Plazzi, G., Mignot, E., et al. (2025). Oveporexton, an oral orexin receptor 2-selective agonist, in narcolepsy type 1. New England Journal of Medicine, 392, 1905-1916.",
    url: "https://doi.org/10.1056/NEJMoa2405847",
  },
  demir2023: {
    text: "Demir, A. B., Bargiotas, P., Tuncel Berktaş, D., İsmailoğulları, S., Akyıldız, U. O., Karadeniz, D., Benbir Şenel, G., & Bassetti, C. L. A. (2023). A Turkish validity and reliability study of the Swiss Narcolepsy Scale. Clinical and Translational Neuroscience, 7(3), 16.",
    url: "https://doi.org/10.3390/ctn7030016",
  },
  fda2026: {
    text: "U.S. Food and Drug Administration. (2026, August 5). FDA approves first drug to treat the full range of narcolepsy type 1 symptoms [Press announcement].",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-drug-treat-full-range-narcolepsy-type-1-symptoms",
  },
  han2011: {
    text: "Han, F., et al. (2011). Narcolepsy onset is seasonal and increased following the H1N1 pandemic in China. Annals of Neurology.",
    url: "https://doi.org/10.1002/ana.22587",
  },
  littner2005: {
    text: "Littner, M. R., et al. (2005). Practice parameters for clinical use of the multiple sleep latency test and the maintenance of wakefulness test. Sleep, 28(1), 113-121.",
    url: "https://doi.org/10.1093/sleep/28.1.113",
  },
  maski2021: {
    text: "Maski, K., Trotti, L. M., Kotagal, S., et al. (2021). Treatment of central disorders of hypersomnolence: an American Academy of Sleep Medicine clinical practice guideline. Journal of Clinical Sleep Medicine, 17(9), 1881-1893.",
    url: "https://doi.org/10.5664/jcsm.9328",
  },
  maski2022: {
    text: "Maski, K., Mignot, E., Plazzi, G., & Dauvilliers, Y. (2022). Disrupted nighttime sleep and sleep instability in narcolepsy. Journal of Clinical Sleep Medicine, 18(1), 289-304.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8807887",
  },
  mignot2001: {
    text: "Mignot, E., Lin, L., Rogers, W., Honda, Y., Qiu, X., Lin, X., ... & Risch, N. (2001). Complex HLA-DR and -DQ interactions confer risk of narcolepsy-cataplexy in three ethnic groups. American Journal of Human Genetics, 68(3), 686-699.",
    url: "https://pubmed.ncbi.nlm.nih.gov/11179016/",
  },
  mignot2002: {
    text: "Mignot, E., Lammers, G. J., Ripley, B., Okun, M., Nevsimalova, S., Overeem, S., ... & Nishino, S. (2002). The role of cerebrospinal fluid hypocretin measurement in the diagnosis of narcolepsy and other hypersomnias. Archives of Neurology, 59(10), 1553-1562.",
    url: "https://doi.org/10.1001/archneur.59.10.1553",
  },
  nishino2000: {
    text: "Nishino, S., Ripley, B., Overeem, S., Lammers, G. J., & Mignot, E. (2000). Hypocretin (orexin) deficiency in human narcolepsy. The Lancet, 355(9197), 39-40.",
    url: "https://doi.org/10.1016/S0140-6736(99)05582-8",
  },
  ohayon1996: {
    text: "Ohayon, M. M., Priest, R. G., Caulet, M., & Guilleminault, C. (1996). Hypnagogic and hypnopompic hallucinations: pathological phenomena? British Journal of Psychiatry, 169(4), 459-467.",
    url: "https://doi.org/10.1192/bjp.169.4.459",
  },
  rogers2001: {
    text: "Rogers, A. E., Aldrich, M. S., & Lin, X. (2001). A comparison of three different sleep schedules for reducing daytime sleepiness in narcolepsy. Sleep, 24(4), 385-391.",
    url: "https://pubmed.ncbi.nlm.nih.gov/11403522/",
  },
  roth2013: {
    text: "Roth, T., Dauvilliers, Y., Mignot, E., Montplaisir, J., Paul, J., Swick, T., & Zee, P. (2013). Disrupted nighttime sleep in narcolepsy. Journal of Clinical Sleep Medicine, 9(9), 955-965.",
    url: "https://doi.org/10.5664/jcsm.3004",
  },
  sateia2014: {
    text: "Sateia, M. J. (2014). International classification of sleep disorders-third edition: highlights and modifications. Chest, 146(5), 1387-1394.",
    url: "https://doi.org/10.1378/chest.14-0970",
  },
  scammell2015: {
    text: "Scammell, T. E. (2015). Narcolepsy. New England Journal of Medicine, 373(27), 2654-2662.",
    url: "https://doi.org/10.1056/NEJMra1500587",
  },
  sharpless2011: {
    text: "Sharpless, B. A., & Barber, J. P. (2011). Lifetime prevalence rates of sleep paralysis: a systematic review. Sleep Medicine Reviews.",
    url: "https://pubmed.ncbi.nlm.nih.gov/21571556/",
  },
  sharpless2016: {
    text: "Sharpless, B. A. (2016). A clinician's guide to recurrent isolated sleep paralysis. Neuropsychiatric Disease and Treatment, 12, 1761-1767.",
    url: "https://doi.org/10.2147/NDT.S100307",
  },
  sturzenegger2004: {
    text: "Sturzenegger, C., & Bassetti, C. L. (2004). The clinical spectrum of narcolepsy with cataplexy: a reappraisal. Journal of Sleep Research, 13(4), 395-406.",
    url: "https://doi.org/10.1111/j.1365-2869.2004.00422.x",
  },
  sturzenegger2018: {
    text: "Sturzenegger, C., Baumann, C. R., Lammers, G. J., Kallweit, U., van der Zande, W. L., & Bassetti, C. L. (2018). Swiss Narcolepsy Scale: a simple screening tool for hypocretin-deficient narcolepsy with cataplexy. Clinical and Translational Neuroscience, 2(2), 34.",
    url: "https://doi.org/10.1177/2514183X18794175",
  },
  takahashi2003: {
    text: "Takahashi, M. (2003). The role of prescribed napping in sleep medicine. Sleep Medicine Reviews, 7(3), 227-235.",
    url: "https://doi.org/10.1053/smrv.2002.0241",
  },
  thannickal2000: {
    text: "Thannickal, T. C., Moore, R. Y., Nienhuis, R., Ramanathan, L., Gulyani, S., Aldrich, M., Cornford, M., & Siegel, J. M. (2000). Reduced number of hypocretin neurons in human narcolepsy. Neuron, 27(3), 469-474.",
    url: "https://doi.org/10.1016/S0896-6273(00)00058-1",
  },
  thorpy2014: {
    text: "Thorpy, M. J., & Krieger, A. C. (2014). Delayed diagnosis of narcolepsy: characterization and impact. Sleep Medicine, 15(5), 502-507.",
    url: "https://doi.org/10.1016/j.sleep.2014.01.015",
  },
  barateau2019: {
    text: "Barateau, L., Chenini, S., Evangelista, E., Jaussent, I., Lopez, R., et al. (2019). Clinical autonomic dysfunction in narcolepsy type 1. Sleep, 42(12), zsz187.",
    url: "https://doi.org/10.1093/sleep/zsz187",
  },
  benjoseph2023: {
    text: "Ben-Joseph, R. H., Saad, R., Black, J., Dabrowski, E. C., Taylor, B., Gallucci, S., & Somers, V. K. (2023). Cardiovascular burden of narcolepsy disease (CV-BOND): a real-world evidence study. Sleep, 46(10), zsad161.",
    url: "https://doi.org/10.1093/sleep/zsad161",
  },
  dhafar2022: {
    text: "Dhafar, H. O., & BaHammam, A. S. (2022). Body weight and metabolic rate changes in narcolepsy: current knowledge and future directions. Metabolites, 12(11), 1120.",
    url: "https://doi.org/10.3390/metabo12111120",
  },
  jennum2021: {
    text: "Jennum, P. J., Plazzi, G., Silvani, A., Surkin, L. A., & Dauvilliers, Y. (2021). Cardiovascular disorders in narcolepsy: review of associations and determinants. Sleep Medicine Reviews, 58, 101440.",
    url: "https://doi.org/10.1016/j.smrv.2021.101440",
  },
  li2021: {
    text: "Li, X., Sanford, L. D., Zong, Q., et al. (2021). Prevalence of depression or depressive symptoms in patients with narcolepsy: a systematic review and meta-analysis. Neuropsychology Review, 31, 89-102.",
    url: "https://doi.org/10.1007/s11065-020-09443-7",
  },
  mahler2014: {
    text: "Mahler, S. V., Moorman, D. E., Smith, R. J., James, M. H., & Aston-Jones, G. (2014). Motivational activation: a unifying hypothesis of orexin/hypocretin function. Nature Neuroscience, 17(10), 1298-1303.",
    url: "https://doi.org/10.1038/nn.3810",
  },
  mahoney2019: {
    text: "Mahoney, C. E., Cogswell, A., Koralnik, I. J., & Scammell, T. E. (2019). The neurobiological basis of narcolepsy. Nature Reviews Neuroscience, 20(2), 83-93.",
    url: "https://doi.org/10.1038/s41583-018-0097-x",
  },
  msd: {
    text: "MSD Manual Professional Edition. Narcolepsy.",
    url: "https://www.msdmanuals.com/professional/neurologic-disorders/sleep-and-wakefulness-disorders/narcolepsy",
  },
  ninds: {
    text: "National Institute of Neurological Disorders and Stroke. Narcolepsy.",
    url: "https://www.ninds.nih.gov/health-information/disorders/narcolepsy",
  },
  patientinfo: {
    text: "Patient.info. Hypnagogic hallucinations.",
    url: "https://patient.info/doctor/history-examination/hypnagogic-hallucinations",
  },
  saper2010: {
    text: "Saper, C. B., Fuller, P. M., Pedersen, N. P., Lu, J., & Scammell, T. E. (2010). Sleep state switching. Neuron, 68(6), 1023-1042.",
    url: "https://doi.org/10.1016/j.neuron.2010.11.032",
  },
  schone2017: {
    text: "Schöne, C., & Burdakov, D. (2017). Orexin/hypocretin and organizing principles for a diversity of wake-promoting neurons in the brain. Current Topics in Behavioral Neurosciences, 33, 51-74.",
    url: "https://doi.org/10.1007/7854_2016_45",
  },
  song2024: {
    text: "Song, Q. X., Suadicani, S. O., Negoro, H., et al. (2024). Disruption of circadian rhythm as a potential pathogenesis of nocturia. Nature Reviews Urology, 22(5), 276-293.",
    url: "https://doi.org/10.1038/s41585-024-00961-0",
  },
  statpearls: {
    text: "StatPearls [Internet]. Narcolepsy. NCBI Bookshelf.",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK459236/",
  },
  straat2020: {
    text: "Straat, M. E., Schinkelshoek, M. S., Fronczek, R., Lammers, G. J., Rensen, P. C. N., & Boon, M. R. (2020). Role of brown adipose tissue in adiposity associated with narcolepsy type 1. Frontiers in Endocrinology, 11, 145.",
    url: "https://doi.org/10.3389/fendo.2020.00145",
  },
  vanderheide2016: {
    text: "van der Heide, A., Werth, E., Donjacour, C. E., Reijntjes, R. H., Lammers, G. J., Van Someren, E. J., Baumann, C. R., & Fronczek, R. (2016). Core body and skin temperature in type 1 narcolepsy in daily life. Sleep, 39(11), 1941-1949.",
    url: "https://doi.org/10.5665/sleep.6220",
  },
  zhang2021: {
    text: "Zhang, R., Gao, S., Wang, S., Zhang, J., Bai, Y., He, S., Zhao, P., & Zhang, H. (2021). Gut microbiota in patients with type 1 narcolepsy. Nature and Science of Sleep, 13, 2007-2018.",
    url: "https://doi.org/10.2147/NSS.S330022",
  },
  beitinger2012: {
    text: "Beitinger, P. A., Fulda, S., Dalal, M. A., Wehrle, R., Keckeis, M., Wetter, T. C., Han, F., Pollmächer, T., & Schuld, A. (2012). Glucose tolerance in patients with narcolepsy. Sleep, 35(2), 231-236.",
    url: "https://doi.org/10.5665/sleep.1628",
  },
  dauvilliers2012: {
    text: "Dauvilliers, Y., Jaussent, I., Krams, B., Scholz, S., Lado, S., Levy, P., & Pepin, J. L. (2012). Non-dipping blood pressure profile in narcolepsy with cataplexy. PLoS ONE, 7(6), e38977.",
    url: "https://doi.org/10.1371/journal.pone.0038977",
  },
  fronczek2008: {
    text: "Fronczek, R., Overeem, S., Reijntjes, R., Lammers, G. J., van Dijk, J. G., & Pijl, H. (2008). Increased heart rate variability but normal resting metabolic rate in hypocretin/orexin-deficient human narcolepsy. Journal of Clinical Sleep Medicine, 4(3), 248-254.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2546458",
  },
  hakizimana2025: {
    text: "Hakizimana, J. C., Izabayo, P., Izukwizabigenza, Z., & Alagbonsi, A. I. (2025). Orexinergic pathway as a potential therapeutic candidate for the modulation of glucose homeostasis. Frontiers in Physiology, 16, 1659753.",
    url: "https://doi.org/10.3389/fphys.2025.1659753",
  },
  harel2024: {
    text: "Harel, B. T., Gattuso, J. J., Latzman, R. D., Maruff, P., Scammell, T. E., & Plazzi, G. (2024). The nature and magnitude of cognitive impairment in narcolepsy type 1, narcolepsy type 2, and idiopathic hypersomnia: a meta-analysis. Sleep Advances, 5(1), zpae043.",
    url: "https://doi.org/10.1093/sleepadvances/zpae043",
  },
  karnani2011: {
    text: "Karnani, M., & Burdakov, D. (2011). Multiple hypothalamic circuits sense and regulate glucose levels. American Journal of Physiology - Regulatory, Integrative and Comparative Physiology, 300(1), R47-R55.",
    url: "https://doi.org/10.1152/ajpregu.00527.2010",
  },
  krahn2021: {
    text: "Krahn, L. E., Zee, P. C., & Thorpy, M. J. (2022). Current understanding of narcolepsy 1 and its comorbidities: what clinicians need to know. Advances in Therapy, 39(1), 221-243.",
    url: "https://doi.org/10.1007/s12325-021-01992-4",
  },
  lecomte2020: {
    text: "Lecomte, A., Barateau, L., Pereira, P., Paulin, L., Auvinen, P., Scheperjans, F., & Dauvilliers, Y. (2020). Gut microbiota composition is associated with narcolepsy type 1. Neurology: Neuroimmunology & Neuroinflammation, 7(6), e896.",
    url: "https://doi.org/10.1212/NXI.0000000000000896",
  },
  leonard2013: {
    text: "Leonard, C. S., & Kukkonen, J. P. (2014). Orexin/hypocretin receptor signalling: a functional perspective. British Journal of Pharmacology, 171(2), 294-313.",
    url: "https://doi.org/10.1111/bph.12296",
  },
  liu2019: {
    text: "Liu, L., Wang, Q., Liu, A., Lan, X., Huang, Y., Zhao, Z., Jie, H., Chen, J., & Zhao, Y. (2019). Physiological implications of orexins/hypocretins on energy metabolism and adipose tissue development. ACS Omega, 5(1), 547-555.",
    url: "https://doi.org/10.1021/acsomega.9b03106",
  },
  shiuchi2009: {
    text: "Shiuchi, T., Haque, M. S., Okamoto, S., et al. (2009). Hypothalamic orexin stimulates feeding-associated glucose utilization in skeletal muscle via sympathetic nervous system. Cell Metabolism, 10(6), 466-480.",
    url: "https://doi.org/10.1016/j.cmet.2009.09.013",
  },
  sieminski2016: {
    text: "Sieminski, M., & Partinen, M. (2016). \"Non-dipping\" is equally frequent in narcoleptic patients and in patients with insomnia. Sleep and Biological Rhythms, 14, 31-36.",
    url: "https://doi.org/10.1007/s41105-015-0004-z",
  },
  tsuneki2012: {
    text: "Tsuneki, H., Wada, T., & Sasaoka, T. (2012). Role of orexin in the central regulation of glucose and energy homeostasis. Endocrine Journal, 59(5), 365-374.",
    url: "https://www.jstage.jst.go.jp/article/endocrj/59/5/59_EJ12-0030/_article",
  },
  verstraete2025: {
    text: "Verstraete, L., & Van Den Bossche, M. (2025). Narcolepsy and psychiatric comorbidity: a review of the literature. International Journal of Clinical and Health Psychology, 25(2).",
    url: "https://www.elsevier.es/en-revista-international-journal-clinical-health-psychology-355-articulo-narcolepsy-psychiatric-comorbidity-review-literature-S1697260025000493",
  },
};