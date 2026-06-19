import React, { useContext, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  Stack, 
  Card,
  CardContent,
} from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BookIcon from '@mui/icons-material/Book';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Reporte2ENE26 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Datos de la arquitectura antigua organizados por digest
  const datosAntiguaPorDigest = {
    '00cff10445af60c7aec8ed57a32676e7': 348.630,
    '031b1a7f6db534b56adeabc9f87bba14': 1250.580,
    '07606ccf8b683f7b55def261571263ee': 602.750,
    '09bb4667fa4012c7753ff777ddd3fbe9': 772.390,
    '0a1b355a46ad03974b0a0356c4c3f24a': 635.260,
    '0b84c75fd9d0540be1ae8a94c12b60ae': 1253.050,
    '0bfcd017921646294df0d257e6b3bbee': 250.000,
    '0de03daa6ebe6e2980401e6987fecccc': 709.210,
    '0f90fb00e4ce9cae40505c62c5999a25': 384.530,
    '1055fc87c04297188b9422e45d801985': 555.520,
    '118ed27846afc7ab60489cd6801de2f5': 745.200,
    '1234e372615b91718f19a3d16a2f54f3': 523.960,
    '13387994fee40126982d93cc14b6df60': 598.740,
    '13f1460cc13570f9a00e4f989fb07a9d': 736.130,
    '145e043dda467467b9c3f3ab125e3ddf': 508.640,
    '1557090e3383271de19d654ca9c2e70e': 390.000,
    '1d17ded84f2298f839ffbec467c33b2e': 886.220,
    '1d2effab9acaccbb87eec4ba7ea8eaf6': 822.890,
    '22ccc18431a21087cad29fd0fbe65c1b': 352.080,
    '23355081b0799d8ade35713b36f4d1c3': 597.240,
    '2590dd592457006756378bdc470736e0': 451.900,
    '2731f5e0e88e4f0ce612bcc2d7c322f9': 458.990,
    '280e22fc8ac7feb16f02871c0ca465c5': 865.490,
    '280f5317d281539a9db300ea2bd0a8d4': 650.580,
    '297e5870659d446249ae0532eca488a7': 722.290,
    '2cbf13393977c39696a9f49b5cd6f817': 646.520,
    '30ec047df0cafad00a883bc388c8163f': 753.510,
    '31cfc7911c5f115d0ff91dff741476be': 658.160,
    '31e205a6239a63d0d13721d9a44de877': 736.020,
    '3202cdc2e8212d965fea03d303e2ee5f': 674.680,
    '32787339e5bae14c8d9fb41426a2f900': 308.770,
    '376c7649115c6cab7480bc1b3bd85b46': 919.870,
    '38e0c71e5aa3da9c128395079fdbd157': 480.880,
    '3b4096c8e9ce846a543ed691404c8fbb': 708.980,
    '3b68120a23d7ca3a1d4ed367c208cd0f': 617.800,
    '3b8934e30c1f0b52c669e87d89e9116d': 298.140,
    '3bcc3c9800002b49404ac4ce2544e86f': 496.570,
    '3e2ecd145a1da16fe74925e302738876': 517.820,
    '3f1850eb0423c1be043553a441e9635c': 409.840,
    '3f67b32a058bcff6484c414c7757046c': 778.340,
    '4049b7ab79a8964667ee079a44917c35': 571.130,
    '4308edabbda49f8d026b8e9fdc453290': 445.720,
    '48d4dcd72f0d7f02bfc9025ed3c2e66b': 442.550,
    '4f8345455ebc44322e67c2746283fa78': 784.990,
    '4fcfeecbb90b96b2f9cb508e2efdab1b': 646.780,
    '4fd4207135fde8e784b7ff5a8fce3d14': 359.050,
    '527a988dc84ddaafdb59fc0d1e25c57b': 797.880,
    '52b6543ee11b971a14a3a8356a236349': 601.520,
    '5539f43adc61ee7fcd627f937d7cbb61': 362.790,
    '5570cf719fcbe05e585725fecf2d30ab': 646.220,
    '58925fbace02a3c3ee807009925716d3': 609.110,
    '5b02124aaecf544c6dae2cf9b6c0d2ef': 668.160,
    '5b14b4254d9d83f554a7c9e126440530': 291.050,
    '5b292653abf1704230cb34f75a9608ff': 381.170,
    '5b4ceb8e9d7438dd4ba44b8d91887e63': 363.020,
    '5bfadf8e50e7532bad4f06db709bd390': 792.840,
    '5c0860f196e71bd7406787466f3cf80a': 566.910,
    '5c19846a23d3cd63f117bfc293c91194': 358.850,
    '5edc056a1129b6207a618484a97cf4d0': 736.700,
    '605ce50d7a774cb32bc2f1e805574336': 289.260,
    '6172325e13c92ebfa1848ba35e102516': 680.660,
    '62cbb50a317f183f1cc46327664a5c2d': 989.490,
    '67ac1389b9cf77e153e0f264ea1ee585': 817.380,
    '68119840a3858bc90aeb191044f4ec4c': 747.100,
    '6839db2de68eef35b54b738400601b35': 445.450,
    '687806bb59046eed2e41153cf5089d6b': 642.690,
    '6ad89996643e61e891fb40d5895d43e2': 634.660,
    '6f0581acd26796fb1b1c62821254aff6': 699.570,
    '6f4eb4d309f1682a3b0528919f33145a': 489.380,
    '70dc9604ceaafd1a50052db173a50984': 768.010,
    '71906e1b211d56e5ce5d3980c641f061': 860.820,
    '73866206cb5f9fa480178458313b600e': 501.640,
    '73fe4e8cf26ca8f2f12b3844bc303bbd': 1007.410,
    '749900af1eb9b4dbf3535bacf468a80e': 437.560,
    '7c6853d5dd00912f8dd1c54766e8b928': 520.820,
    '7d284c8190ca71575ef667ec0927ff0d': 742.790,
    '7d3b520629448b0811134e3be3d5572a': 496.540,
    '808804540bc1cfc069a296ca8e559660': 769.060,
    '81dade28549dd8df680f5a6236585459': 429.050,
    '82d89b433bd3f8618290d42a278a1007': 444.810,
    '85be8d9f4ac079b6aabb7285de9bb233': 584.030,
    '88d992feb88625c087b216579383b6c8': 329.700,
    '8abfaebf77c31bbcc012a0d9a5b8eb1d': 412.890,
    '8afb104f67ee3624ca43356f423566ab': 334.850,
    '92077acf16575e596f8b7048d3ad858e': 490.950,
    '926b5d6b9828a0c6257eb91a1fe7eaa0': 298.140,
    '935aa007e33eca6483c550f62a6002b0': 865.620,
    '984fe49b21e421ae2d89f1cf0cf92319': 691.930,
    '9b6ff1bfbb1a3a1386fcee31cfd49e9f': 749.940,
    'a006581ba75826f006c47ab66bfa304a': 519.700,
    'a06a2f3d228020f5138311c7ae7ba436': 354.000,
    'a0b704267ecdd88656ee79393362e2d6': 347.670,
    'a0db068b9d509b4a64fd47f13b9dd710': 590.050,
    'a3ae01eb81d70e0b23a58c0fdf1a808d': 811.630,
    'a4b920790539c6264f6afd964db8b4d4': 903.800,
    'a5a69e2932ff60ffda29fbf1d0b35ede': 423.220,
    'a65fac492e5ba77a9e90ec5fb8dde267': 599.770,
    'a73d773d535a83339b6210353f44e279': 448.270,
    'a93dfa98aa43063bf3034e7b3e46eed2': 783.680,
    'aafa0167c7cbdb886e421975c779660c': 659.680,
    'ad2b9cffe6e6aba567d6a59de966ef6a': 474.780,
    'ad68d2d43bc36527fea017a5f706398c': 534.730,
    'ae439b5e968c54a986c959669c6898a6': 898.220,
    'b151e278a50d7a91acd86b35bae686df': 514.060,
    'b15486f9d8baea48d5d5a8952b652f1e': 476.490,
    'b877453876a85f936bbeedd78b725cf9': 1228.180,
    'bc54c3229b1bf2b93345423d00a3eccd': 388.850,
    'be86828002f73b88df597884cc6fb898': 369.520,
    'bec9e4b5f939e8b1f901078dcee462ec': 778.540,
    'c08e9758d7143aace9b03c200791299d': 724.530,
    'c15bbf094e5f0137e1c8d5054a4c5372': 689.350,
    'c2a45b15f5d6e9172813b2db55992a02': 657.180,
    'c55c786ccd8228d1b05e79d34848762c': 471.460,
    'c5938da26555edbcf1c4554440054a5a': 535.040,
    'c7800f890bacdbf5959ff428a2112f2b': 696.500,
    'cfa51a792179efa6a04747d6c8b4c402': 366.230,
    'd0fe93510030b6f37de866be6c8d14f6': 432.730,
    'd65ca86e060be91666e21307d998f7e5': 515.200,
    'd7d568b06b0759307b6e64b0478a0139': 605.470,
    'd8016a8cd77de72b0c214b0f1973481c': 403.780,
    'db7310a08ba30830682f54cc77bca9e4': 447.550,
    'dce8dd2d004d041998aa173b60fa6025': 799.710,
    'dea464ce6cc4c22a9ee886c55d4f8142': 494.620,
    'df31c650468298508e1b1f5cd189a0a5': 315.700,
    'e1cbb7876e161170851ed071c423cfff': 526.270,
    'e60ca21f7f7c1954f72b65d211d49a02': 456.460,
    'e662222cdb3ca745a05a40e7492629a9': 770.500,
    'e82b500b121e36ac14acd17e6b73885e': 623.190,
    'e84b6fb8a9fd7f5bbcf0e0ea62dd990a': 660.100,
    'e93710689842be5f3e7f7c13a09a3dc2': 485.170,
    'e94b53bbed2039562a0225de3a8e6226': 604.920,
    'e9c36b4fd0905ef2161abcc0c08b61e0': 546.310,
    'ebe8d5021f9f04aa1b2b37b30db0fbe3': 797.430,
    'ebeff6276ca280ba185590330e7f431f': 875.900,
    'ec82f272d5e42e3f99432e36a6c28051': 452.840,
    'eca7cff9f6347363f2b4ad864ec061c7': 369.730,
    'ed61794824ab7b2de413efedae4dec0a': 768.040,
    'ed8c3a13b00b125acd2391308729f36f': 375.250,
    'ee2688ea71da4521111b84d6b8a8f450': 591.940,
    'f026b0a4ae5d673ee86043540c0d5640': 599.120,
    'f0f9ea0547d77ecc791f8ae684945080': 495.820,
    'f1ae5ccc5586429e5c5eb65cf23e8aee': 402.890,
    'f1cd782f4a4bee522b2c104f911873a2': 775.430,
    'f27d322fa15b4780d61d726f6b098ebd': 557.140,
    'f506d3c9338e0d13a18779ce4b37a9b3': 280.830,
    'f85db340ee1a8272290851f3fda35b1c': 666.070,
    'fab1f827e7450652344667782f30cee7': 701.570,
    'fe4860637dd28bf48705e402a4190fd8': 319.480,
    'fe8a6c3cfed6ea2c56093e54937f3697': 828.210,
    'ff921f9bb17e5cc26133ff61afd7b0b0': 690.590
  };

  // Datos de la nueva arquitectura organizados por digest
  const datosNuevaPorDigest = {
    '00cff10445af60c7aec8ed57a32676e7': 121.909,
    '031b1a7f6db534b56adeabc9f87bba14': 170.133,
    '07606ccf8b683f7b55def261571263ee': 104.014,
    '09bb4667fa4012c7753ff777ddd3fbe9': 226.678,
    '0a1b355a46ad03974b0a0356c4c3f24a': 173.736,
    '0b84c75fd9d0540be1ae8a94c12b60ae': 233.541,
    '0bfcd017921646294df0d257e6b3bbee': 331.987,
    '0de03daa6ebe6e2980401e6987fecccc': 197.888,
    '0f90fb00e4ce9cae40505c62c5999a25': 151.634,
    '1055fc87c04297188b9422e45d801985': 296.646,
    '118ed27846afc7ab60489cd6801de2f5': 217.020,
    '1234e372615b91718f19a3d16a2f54f3': 148.851,
    '13387994fee40126982d93cc14b6df60': 117.500,
    '13f1460cc13570f9a00e4f989fb07a9d': 176.068,
    '145e043dda467467b9c3f3ab125e3ddf': 90.534,
    '1557090e3383271de19d654ca9c2e70e': 75.500,
    '1d17ded84f2298f839ffbec467c33b2e': 199.421,
    '1d2effab9acaccbb87eec4ba7ea8eaf6': 180.174,
    '22ccc18431a21087cad29fd0fbe65c1b': 167.672,
    '23355081b0799d8ade35713b36f4d1c3': 147.879,
    '2590dd592457006756378bdc470736e0': 85.832,
    '2731f5e0e88e4f0ce612bcc2d7c322f9': 116.023,
    '280e22fc8ac7feb16f02871c0ca465c5': 222.499,
    '280f5317d281539a9db300ea2bd0a8d4': 90.031,
    '297e5870659d446249ae0532eca488a7': 202.061,
    '2cbf13393977c39696a9f49b5cd6f817': 277.265,
    '30ec047df0cafad00a883bc388c8163f': 291.902,
    '31cfc7911c5f115d0ff91dff741476be': 136.598,
    '31e205a6239a63d0d13721d9a44de877': 157.969,
    '3202cdc2e8212d965fea03d303e2ee5f': 172.435,
    '32787339e5bae14c8d9fb41426a2f900': 45.857,
    '376c7649115c6cab7480bc1b3bd85b46': 280.790,
    '38e0c71e5aa3da9c128395079fdbd157': 110.624,
    '3b4096c8e9ce846a543ed691404c8fbb': 153.813,
    '3b68120a23d7ca3a1d4ed367c208cd0f': 157.246,
    '3b8934e30c1f0b52c669e87d89e9116d': 44.220,
    '3bcc3c9800002b49404ac4ce2544e86f': 120.042,
    '3e2ecd145a1da16fe74925e302738876': 119.663,
    '3f1850eb0423c1be043553a441e9635c': 53.749,
    '3f67b32a058bcff6484c414c7757046c': 38.974,
    '4049b7ab79a8964667ee079a44917c35': 65.610,
    '4308edabbda49f8d026b8e9fdc453290': 54.827,
    '48d4dcd72f0d7f02bfc9025ed3c2e66b': 118.384,
    '4f8345455ebc44322e67c2746283fa78': 151.972,
    '4fcfeecbb90b96b2f9cb508e2efdab1b': 124.488,
    '4fd4207135fde8e784b7ff5a8fce3d14': 61.336,
    '527a988dc84ddaafdb59fc0d1e25c57b': 162.079,
    '52b6543ee11b971a14a3a8356a236349': 145.530,
    '5539f43adc61ee7fcd627f937d7cbb61': 256.160,
    '5570cf719fcbe05e585725fecf2d30ab': 164.679,
    '58925fbace02a3c3ee807009925716d3': 80.364,
    '5b02124aaecf544c6dae2cf9b6c0d2ef': 500.953,
    '5b14b4254d9d83f554a7c9e126440530': 13.600,
    '5b292653abf1704230cb34f75a9608ff': 75.481,
    '5b4ceb8e9d7438dd4ba44b8d91887e63': 76.270,
    '5bfadf8e50e7532bad4f06db709bd390': 147.111,
    '5c0860f196e71bd7406787466f3cf80a': 90.521,
    '5c19846a23d3cd63f117bfc293c91194': 103.031,
    '5edc056a1129b6207a618484a97cf4d0': 157.681,
    '605ce50d7a774cb32bc2f1e805574336': 45.593,
    '6172325e13c92ebfa1848ba35e102516': 113.520,
    '62cbb50a317f183f1cc46327664a5c2d': 163.547,
    '67ac1389b9cf77e153e0f264ea1ee585': 134.453,
    '68119840a3858bc90aeb191044f4ec4c': 124.405,
    '6839db2de68eef35b54b738400601b35': 142.726,
    '687806bb59046eed2e41153cf5089d6b': 92.531,
    '6ad89996643e61e891fb40d5895d43e2': 81.213,
    '6f0581acd26796fb1b1c62821254aff6': 241.744,
    '6f4eb4d309f1682a3b0528919f33145a': 201.491,
    '70dc9604ceaafd1a50052db173a50984': 136.541,
    '71906e1b211d56e5ce5d3980c641f061': 151.060,
    '73866206cb5f9fa480178458313b600e': 58.506,
    '73fe4e8cf26ca8f2f12b3844bc303bbd': 302.074,
    '749900af1eb9b4dbf3535bacf468a80e': 121.567,
    '7c6853d5dd00912f8dd1c54766e8b928': 113.245,
    '7d284c8190ca71575ef667ec0927ff0d': 167.248,
    '7d3b520629448b0811134e3be3d5572a': 150.883,
    '808804540bc1cfc069a296ca8e559660': 184.206,
    '81dade28549dd8df680f5a6236585459': 95.342,
    '82d89b433bd3f8618290d42a278a1007': 131.908,
    '85be8d9f4ac079b6aabb7285de9bb233': 119.674,
    '88d992feb88625c087b216579383b6c8': 67.048,
    '8abfaebf77c31bbcc012a0d9a5b8eb1d': 142.289,
    '8afb104f67ee3624ca43356f423566ab': 57.736,
    '92077acf16575e596f8b7048d3ad858e': 107.114,
    '926b5d6b9828a0c6257eb91a1fe7eaa0': 62.033,
    '935aa007e33eca6483c550f62a6002b0': 144.530,
    '984fe49b21e421ae2d89f1cf0cf92319': 109.896,
    '9b6ff1bfbb1a3a1386fcee31cfd49e9f': 162.170,
    'a006581ba75826f006c47ab66bfa304a': 69.631,
    'a06a2f3d228020f5138311c7ae7ba436': 248.504,
    'a0b704267ecdd88656ee79393362e2d6': 47.134,
    'a0db068b9d509b4a64fd47f13b9dd710': 126.149,
    'a3ae01eb81d70e0b23a58c0fdf1a808d': 16.075,
    'a4b920790539c6264f6afd964db8b4d4': 15.132,
    'a5a69e2932ff60ffda29fbf1d0b35ede': 48.393,
    'a65fac492e5ba77a9e90ec5fb8dde267': 183.727,
    'a73d773d535a83339b6210353f44e279': 413.861,
    'a93dfa98aa43063bf3034e7b3e46eed2': 156.974,
    'aafa0167c7cbdb886e421975c779660c': 53.792,
    'ad2b9cffe6e6aba567d6a59de966ef6a': 127.817,
    'ad68d2d43bc36527fea017a5f706398c': 134.856,
    'ae439b5e968c54a986c959669c6898a6': 207.264,
    'b151e278a50d7a91acd86b35bae686df': 64.708,
    'b15486f9d8baea48d5d5a8952b652f1e': 239.715,
    'b877453876a85f936bbeedd78b725cf9': 112.955,
    'bc54c3229b1bf2b93345423d00a3eccd': 118.141,
    'be86828002f73b88df597884cc6fb898': 42.378,
    'bec9e4b5f939e8b1f901078dcee462ec': 89.156,
    'c08e9758d7143aace9b03c200791299d': 403.716,
    'c15bbf094e5f0137e1c8d5054a4c5372': 237.037,
    'c2a45b15f5d6e9172813b2db55992a02': 211.875,
    'c55c786ccd8228d1b05e79d34848762c': 128.632,
    'c5938da26555edbcf1c4554440054a5a': 81.947,
    'c7800f890bacdbf5959ff428a2112f2b': 100.059,
    'cfa51a792179efa6a04747d6c8b4c402': 144.027,
    'd0fe93510030b6f37de866be6c8d14f6': 72.862,
    'd65ca86e060be91666e21307d998f7e5': 133.297,
    'd7d568b06b0759307b6e64b0478a0139': 102.305,
    'd8016a8cd77de72b0c214b0f1973481c': 82.178,
    'db7310a08ba30830682f54cc77bca9e4': 272.275,
    'dce8dd2d004d041998aa173b60fa6025': 179.367,
    'dea464ce6cc4c22a9ee886c55d4f8142': 147.219,
    'df31c650468298508e1b1f5cd189a0a5': 57.626,
    'e1cbb7876e161170851ed071c423cfff': 115.168,
    'e60ca21f7f7c1954f72b65d211d49a02': 114.604,
    'e662222cdb3ca745a05a40e7492629a9': 168.760,
    'e82b500b121e36ac14acd17e6b73885e': 118.939,
    'e84b6fb8a9fd7f5bbcf0e0ea62dd990a': 128.942,
    'e93710689842be5f3e7f7c13a09a3dc2': 121.881,
    'e94b53bbed2039562a0225de3a8e6226': 138.484,
    'e9c36b4fd0905ef2161abcc0c08b61e0': 125.168,
    'ebe8d5021f9f04aa1b2b37b30db0fbe3': 165.309,
    'ebeff6276ca280ba185590330e7f431f': 130.350,
    'ec82f272d5e42e3f99432e36a6c28051': 82.598,
    'eca7cff9f6347363f2b4ad864ec061c7': 100.412,
    'ed61794824ab7b2de413efedae4dec0a': 177.714,
    'ed8c3a13b00b125acd2391308729f36f': 83.981,
    'ee2688ea71da4521111b84d6b8a8f450': 96.525,
    'f026b0a4ae5d673ee86043540c0d5640': 130.238,
    'f0f9ea0547d77ecc791f8ae684945080': 83.391,
    'f1ae5ccc5586429e5c5eb65cf23e8aee': 62.226,
    'f1cd782f4a4bee522b2c104f911873a2': 138.786,
    'f27d322fa15b4780d61d726f6b098ebd': 442.937,
    'f506d3c9338e0d13a18779ce4b37a9b3': 141.214,
    'f85db340ee1a8272290851f3fda35b1c': 163.170,
    'fab1f827e7450652344667782f30cee7': 199.406,
    'fe4860637dd28bf48705e402a4190fd8': 55.631,
    'fe8a6c3cfed6ea2c56093e54937f3697': 219.423,
    'ff921f9bb17e5cc26133ff61afd7b0b0': 186.457
  };

  // Obtener todos los digest únicos (de ambas arquitecturas)
  const todosLosDigest = [...new Set([
    ...Object.keys(datosAntiguaPorDigest),
    ...Object.keys(datosNuevaPorDigest)
  ])].sort();

  // Calcular métricas
  const totalLibros = todosLosDigest.length;
  const tiempoTotalAntiguaSeg = 89157.900;
  const tiempoTotalNuevaSeg = 21445.246;
  const tiempoTotalAntiguaMin = 1485.965;
  const tiempoTotalNuevaMin = 357.421;
  const tiempoTotalAntiguaHoras = 24.766;
  const tiempoTotalNuevaHoras = 5.957;
  const tiempoPromedioAntiguaSeg = 594.386;
  const tiempoPromedioNuevaSeg = 142.968;
  const tiempoPromedioAntiguaMin = 9.906;
  const tiempoPromedioNuevaMin = 2.383;
  const tiempoPromedioPorPaginaAntigua = 10.200;
  const tiempoPromedioPorPaginaNueva = 2.470;
  const tiempoAhorradoSeg = tiempoTotalAntiguaSeg - tiempoTotalNuevaSeg;
  const tiempoAhorradoHoras = tiempoAhorradoSeg / 3600;
  const porcentajeMejora = ((tiempoTotalAntiguaSeg - tiempoTotalNuevaSeg) / tiempoTotalAntiguaSeg) * 100;

  // ============================================
  // NUEVAS MÉTRICAS (Con nuevas funciones y filtros)
  // ============================================
  const totalLibrosNuevo = 148;
  const tiempoTotalNuevoSeg = 39453.626;
  const tiempoTotalNuevoMin = 657.5604333;
  const tiempoTotalNuevoHoras = 10.9593406;
  const tiempoPromedioNuevoSeg = 266.5785541;
  const tiempoPromedioNuevoMin = 4.44297590090;
  const tiempoMinimoNuevoSeg = 22.057;
  const tiempoMaximoNuevoSeg = 732.636;
  const totalPaginasNuevo = 8709;
  const tiempoPromedioPorPaginaNuevo = 4.58322520499;

  // Comparación: Versión anterior vs Nueva versión (con nuevas funciones)
  const impactoNuevasFuncionesSeg = tiempoTotalNuevoSeg - tiempoTotalNuevaSeg;
  const impactoNuevasFuncionesHoras = impactoNuevasFuncionesSeg / 3600;
  const porcentajeAumentoTiempo = ((tiempoTotalNuevoSeg - tiempoTotalNuevaSeg) / tiempoTotalNuevaSeg) * 100;
  const porcentajeAumentoTiempoPorPagina = ((tiempoPromedioPorPaginaNuevo - tiempoPromedioPorPaginaNueva) / tiempoPromedioPorPaginaNueva) * 100;

  // Porcentajes de mejora comparando con arquitectura antigua
  const porcentajeMejoraNuevaVsAntigua = porcentajeMejora; // Ya calculado
  const porcentajeMejoraNuevaConFuncionesVsAntigua = ((tiempoTotalAntiguaSeg - tiempoTotalNuevoSeg) / tiempoTotalAntiguaSeg) * 100;
  const porcentajeMejoraPorPaginaNuevaVsAntigua = ((tiempoPromedioPorPaginaAntigua - tiempoPromedioPorPaginaNueva) / tiempoPromedioPorPaginaAntigua) * 100;
  const porcentajeMejoraPorPaginaNuevaConFuncionesVsAntigua = ((tiempoPromedioPorPaginaAntigua - tiempoPromedioPorPaginaNuevo) / tiempoPromedioPorPaginaAntigua) * 100;

  // Cálculos para proyección de 600,000 páginas (versión anterior)
  const paginasObjetivo = 600000;
  const tiempoPara600kPaginasSeg = paginasObjetivo * tiempoPromedioPorPaginaNueva;
  const tiempoPara600kPaginasMin = tiempoPara600kPaginasSeg / 60;
  const tiempoPara600kPaginasHoras = tiempoPara600kPaginasSeg / 3600;
  const tiempoPara600kPaginasDias = tiempoPara600kPaginasHoras / 24;

  // Cálculos para proyección de 600,000 páginas (nueva versión con funciones adicionales)
  const tiempoPara600kPaginasNuevoSeg = paginasObjetivo * tiempoPromedioPorPaginaNuevo;
  const tiempoPara600kPaginasNuevoMin = tiempoPara600kPaginasNuevoSeg / 60;
  const tiempoPara600kPaginasNuevoHoras = tiempoPara600kPaginasNuevoSeg / 3600;
  const tiempoPara600kPaginasNuevoDias = tiempoPara600kPaginasNuevoHoras / 24;

  // Cálculos de costo RTX A6000 en Datacrunch
  const costoPorHoraRTXA6000 = 0.4900; // USD por hora
  const costoTotal150Libros = tiempoTotalNuevaHoras * costoPorHoraRTXA6000;
  const costoTotal148LibrosNuevo = tiempoTotalNuevoHoras * costoPorHoraRTXA6000;
  const costoPara600kPaginas = tiempoPara600kPaginasHoras * costoPorHoraRTXA6000;
  const costoPara600kPaginasNuevo = tiempoPara600kPaginasNuevoHoras * costoPorHoraRTXA6000;

  // Preparar datos para gráficas ordenados por digest
  const tiemposAntigua = todosLosDigest.map(digest => datosAntiguaPorDigest[digest] || 0);
  const tiemposNueva = todosLosDigest.map(digest => datosNuevaPorDigest[digest] || 0);
  
  // Calcular porcentajes de mejora por digest
  const porcentajesMejora = todosLosDigest.map(digest => {
    const antigua = datosAntiguaPorDigest[digest];
    const nueva = datosNuevaPorDigest[digest];
    if (!antigua || !nueva) return 0;
    return ((antigua - nueva) / antigua) * 100;
  });

  // Crear labels más cortos para las gráficas (primeros 8 caracteres del digest)
  const labelsGrafica = todosLosDigest.map(digest => digest.substring(0, 8) + '...');

  // Datos para gráfica comparativa de tiempos
  const chartDataComparativa = {
    labels: labelsGrafica,
    datasets: [
      {
        label: 'Arquitectura Antigua (segundos)',
        data: tiemposAntigua,
        backgroundColor: darkMode === 1 ? 'rgba(156, 163, 175, 0.6)' : 'rgba(156, 163, 175, 0.6)',
        borderColor: darkMode === 1 ? 'rgba(156, 163, 175, 1)' : 'rgba(156, 163, 175, 1)',
        borderWidth: 1,
      },
      {
        label: 'Nueva Arquitectura (segundos)',
        data: tiemposNueva,
        backgroundColor: darkMode === 1 ? 'rgba(34, 197, 94, 0.6)' : 'rgba(34, 197, 94, 0.6)',
        borderColor: darkMode === 1 ? 'rgba(34, 197, 94, 1)' : 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Datos para gráfica de porcentaje de mejora
  const chartDataPorcentajeMejora = {
    labels: labelsGrafica,
    datasets: [
      {
        label: 'Porcentaje de Mejora (%)',
        data: porcentajesMejora,
        backgroundColor: darkMode === 1 ? 'rgba(59, 130, 246, 0.6)' : 'rgba(59, 130, 246, 0.6)',
        borderColor: darkMode === 1 ? 'rgba(59, 130, 246, 1)' : 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
    ],
  };

  // Opciones para gráficas
  const chartOptionsComparativa = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
        },
      },
      title: {
        display: true,
        text: 'Comparación de Tiempos de Procesamiento por Libro',
        color: darkMode === 1 ? '#e0e0e0' : '#333',
        font: {
          size: 16,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          title: function(context) {
            const index = context[0].dataIndex;
            return `Digest: ${todosLosDigest[index]}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
          maxRotation: 90,
          minRotation: 90,
          maxTicksLimit: 30,
        },
        grid: {
          color: darkMode === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
      },
      y: {
        ticks: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
        },
        grid: {
          color: darkMode === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        title: {
          display: true,
          text: 'Tiempo (segundos)',
          color: darkMode === 1 ? '#e0e0e0' : '#333',
        },
      },
    },
  };

  const chartOptionsPorcentajeMejora = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
        },
      },
      title: {
        display: true,
        text: 'Porcentaje de Mejora por Libro',
        color: darkMode === 1 ? '#e0e0e0' : '#333',
        font: {
          size: 16,
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          title: function(context) {
            const index = context[0].dataIndex;
            return `Digest: ${todosLosDigest[index]}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
          maxRotation: 90,
          minRotation: 90,
          maxTicksLimit: 30,
        },
        grid: {
          color: darkMode === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
      },
      y: {
        ticks: {
          color: darkMode === 1 ? '#e0e0e0' : '#333',
          callback: function(value) {
            return value.toFixed(1) + '%';
          },
        },
        grid: {
          color: darkMode === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
        },
        title: {
          display: true,
          text: 'Porcentaje de Mejora (%)',
          color: darkMode === 1 ? '#e0e0e0' : '#333',
        },
      },
    },
  };

  useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      requestAnimationFrame(() => {
        mainElement.scrollTop = 0;
      });
    }
  }, []);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: darkMode === 1 ? '#121212' : 'inherit',
      minHeight: '100vh',
      gap: 3
    }}>
      <ScrollToTop />
      
      {/* Encabezado */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 2, 
          background: darkMode === 1 
            ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
            : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white',
        }}
      >
        <Typography variant="h3" gutterBottom>
          Reporte Ejecutivo: Tiempos de Procesamiento
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          Comparación de Arquitecturas - 2 Enero 2026
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 2, opacity: 0.8 }}>
          Análisis de rendimiento: Arquitectura Antigua vs Nueva Arquitectura
        </Typography>
      </Paper>

      {/* Métricas Principales */}
      <Grid container spacing={3}>
        {/* Total de Libros */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            height: '100%',
            bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper',
            border: darkMode === 1 ? '1px solid #333' : 'none'
          }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <BookIcon sx={{ fontSize: 40, color: '#4070F4' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                    {totalLibros}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total de Libros
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Porcentaje de Mejora */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            height: '100%',
            bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper',
            border: darkMode === 1 ? '1px solid #333' : 'none'
          }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <TrendingUpIcon sx={{ fontSize: 40, color: '#22c55e' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                    {porcentajeMejora.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Mejora Promedio
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Tiempo Ahorrado */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            height: '100%',
            bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper',
            border: darkMode === 1 ? '1px solid #333' : 'none'
          }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <AccessTimeIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                    {tiempoAhorradoHoras.toFixed(1)}h
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Tiempo Ahorrado
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Comparación */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ 
            height: '100%',
            bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper',
            border: darkMode === 1 ? '1px solid #333' : 'none'
          }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <CompareArrowsIcon sx={{ fontSize: 40, color: '#8b5cf6' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                    {(tiempoTotalAntiguaHoras / tiempoTotalNuevaHoras).toFixed(1)}x
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Más Rápido
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tiempos Totales y Promedios */}
      <Grid container spacing={3}>
        {/* Tiempo Total Antigua */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
            <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
              Arquitectura Antigua
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Total</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                    {tiempoTotalAntiguaHoras.toFixed(2)} horas
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tiempoTotalAntiguaMin.toFixed(2)} minutos
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Promedio</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                    {tiempoPromedioAntiguaMin.toFixed(2)} min/libro
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tiempoPromedioAntiguaSeg.toFixed(2)} seg/libro
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Promedio por Página</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                    {tiempoPromedioPorPaginaAntigua.toFixed(2)} seg/página
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Tiempo Total Nueva */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
            <Typography variant="h6" gutterBottom sx={{ color: '#22c55e', mb: 2 }}>
              Nueva Arquitectura
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Total</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                    {tiempoTotalNuevaHoras.toFixed(2)} horas
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tiempoTotalNuevaMin.toFixed(2)} minutos
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Promedio</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                    {tiempoPromedioNuevaMin.toFixed(2)} min/libro
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tiempoPromedioNuevaSeg.toFixed(2)} seg/libro
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Tiempo Promedio por Página</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                    {tiempoPromedioPorPaginaNueva.toFixed(2)} seg/página
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Resumen de Mejoras */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
        <Stack direction="row" alignItems="center" spacing={2} mb={2}>
          <SpeedIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
            Resumen de Mejoras
          </Typography>
        </Stack>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                {porcentajeMejora.toFixed(1)}%
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Más rápido en promedio
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                {tiempoAhorradoHoras.toFixed(1)} horas
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Tiempo total ahorrado
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#8b5cf6' }}>
                {(tiempoPromedioPorPaginaAntigua / tiempoPromedioPorPaginaNueva).toFixed(1)}x
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Más eficiente por página
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Impacto de Nuevas Funciones y Filtros */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
        <Stack direction="row" alignItems="center" spacing={2} mb={3}>
          <SpeedIcon sx={{ color: '#f59e0b', fontSize: 28 }} />
          <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
            Impacto de Nuevas Funciones y Filtros
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Comparación entre la versión inicial de la nueva arquitectura vs. versión con funciones adicionales ({totalLibrosNuevo} libros procesados)
        </Typography>
        
        <Grid container spacing={3}>
          {/* Comparación de Tiempos Totales */}
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa' }}>
              <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                Tiempo Total de Procesamiento
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Versión Inicial</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                      {tiempoTotalNuevaHoras.toFixed(2)}h
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoTotalNuevaMin.toFixed(1)} min
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Con Nuevas Funciones</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                      {tiempoTotalNuevoHoras.toFixed(2)}h
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoTotalNuevoMin.toFixed(1)} min
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ mt: 1, p: 1.5, bgcolor: darkMode === 1 ? '#333' : '#fff', borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary">Diferencia</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: impactoNuevasFuncionesHoras > 0 ? '#ef4444' : '#22c55e' }}>
                      {impactoNuevasFuncionesHoras > 0 ? '+' : ''}{impactoNuevasFuncionesHoras.toFixed(2)} horas
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({porcentajeAumentoTiempo > 0 ? '+' : ''}{porcentajeAumentoTiempo.toFixed(1)}% de aumento)
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Comparación de Tiempo Promedio por Página */}
          <Grid item xs={12} md={6}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa' }}>
              <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                Tiempo Promedio por Página
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Versión Inicial</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                      {tiempoPromedioPorPaginaNueva.toFixed(2)} seg
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Con Nuevas Funciones</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                      {tiempoPromedioPorPaginaNuevo.toFixed(2)} seg
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ mt: 1, p: 1.5, bgcolor: darkMode === 1 ? '#333' : '#fff', borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary">Diferencia</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: porcentajeAumentoTiempoPorPagina > 0 ? '#ef4444' : '#22c55e' }}>
                      {porcentajeAumentoTiempoPorPagina > 0 ? '+' : ''}{porcentajeAumentoTiempoPorPagina.toFixed(1)}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {(tiempoPromedioPorPaginaNuevo - tiempoPromedioPorPaginaNueva).toFixed(2)} seg/página adicionales
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Métricas Adicionales */}
          <Grid item xs={12} md={4}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa' }}>
              <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                Tiempo Promedio por Libro
              </Typography>
              <Box>
                <Typography variant="body2" color="text.secondary">Versión Inicial</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {tiempoPromedioNuevaMin.toFixed(2)} min/libro
                </Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">Con Nuevas Funciones</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                  {tiempoPromedioNuevoMin.toFixed(2)} min/libro
                </Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa' }}>
              <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                Rango de Tiempos
              </Typography>
              <Box>
                <Typography variant="body2" color="text.secondary">Mínimo</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {tiempoMinimoNuevoSeg.toFixed(2)} seg
                </Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">Máximo</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ef4444' }}>
                  {tiempoMaximoNuevoSeg.toFixed(2)} seg
                </Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa' }}>
              <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                Total de Páginas
              </Typography>
              <Box>
                <Typography variant="body2" color="text.secondary">Páginas procesadas</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4070F4' }}>
                  {totalPaginasNuevo.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">Libros procesados</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4070F4' }}>
                  {totalLibrosNuevo}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Paper>

      {/* Proyección y Costos */}
      <Grid container spacing={3}>
        {/* Proyección para 600,000 páginas - Comparación */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={3}>
              <TrendingUpIcon sx={{ color: '#4070F4', fontSize: 28 }} />
              <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                Proyección: 600,000 Páginas
              </Typography>
            </Stack>
            <Grid container spacing={3}>
              {/* Versión Inicial */}
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#22c55e', mb: 2 }}>
                    Versión Inicial (Sin nuevas funciones)
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#22c55e', mb: 1 }}>
                      {tiempoPara600kPaginasHoras.toFixed(1)} horas
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {tiempoPara600kPaginasMin.toFixed(0)} minutos • {tiempoPara600kPaginasDias.toFixed(1)} días
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Tiempo por página</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                        {tiempoPromedioPorPaginaNueva.toFixed(2)} seg
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Costo estimado</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                        ${costoPara600kPaginas.toFixed(2)} USD
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              {/* Versión con Nuevas Funciones */}
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#fff3cd' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#f59e0b', mb: 2 }}>
                    Con Nuevas Funciones y Filtros
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f59e0b', mb: 1 }}>
                      {tiempoPara600kPaginasNuevoHoras.toFixed(1)} horas
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {tiempoPara600kPaginasNuevoMin.toFixed(0)} minutos • {tiempoPara600kPaginasNuevoDias.toFixed(1)} días
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Tiempo por página</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                        {tiempoPromedioPorPaginaNuevo.toFixed(2)} seg
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Costo estimado</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                        ${costoPara600kPaginasNuevo.toFixed(2)} USD
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              {/* Diferencia */}
              <Grid item xs={12}>
                <Box sx={{ p: 2, bgcolor: darkMode === 1 ? '#333' : '#f8f9fa', borderRadius: 2 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Diferencia en tiempo y costo
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6} md={3}>
                      <Typography variant="body2" color="text.secondary">Tiempo adicional</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ef4444' }}>
                        +{(tiempoPara600kPaginasNuevoHoras - tiempoPara600kPaginasHoras).toFixed(1)} horas
                      </Typography>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Typography variant="body2" color="text.secondary">Costo adicional</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ef4444' }}>
                        +${(costoPara600kPaginasNuevo - costoPara600kPaginas).toFixed(2)} USD
                      </Typography>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Typography variant="body2" color="text.secondary">% Aumento tiempo</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ef4444' }}>
                        +{porcentajeAumentoTiempoPorPagina.toFixed(1)}%
                      </Typography>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Typography variant="body2" color="text.secondary">Total páginas</Typography>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4070F4' }}>
                        {paginasObjetivo.toLocaleString()}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Costos RTX A6000 - Comparación */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={3}>
              <SpeedIcon sx={{ color: '#4070F4', fontSize: 28 }} />
              <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50' }}>
                Costos de Infraestructura - RTX A6000
              </Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Datacrunch • ${costoPorHoraRTXA6000.toFixed(4)} USD/hora
            </Typography>
            <Grid container spacing={3}>
              {/* Costo para libros procesados */}
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                    Costo para Libros Procesados
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Versión Inicial ({totalLibros} libros)</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                      ${costoTotal150Libros.toFixed(2)} USD
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoTotalNuevaHoras.toFixed(2)} horas
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Con Nuevas Funciones ({totalLibrosNuevo} libros)</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                      ${costoTotal148LibrosNuevo.toFixed(2)} USD
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoTotalNuevoHoras.toFixed(2)} horas
                    </Typography>
                  </Box>
                </Paper>
              </Grid>

              {/* Costo para 600k páginas */}
              <Grid item xs={12} md={6}>
                <Paper elevation={1} sx={{ p: 2, borderRadius: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 2 }}>
                    Costo Proyectado para 600,000 Páginas
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Versión Inicial</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                      ${costoPara600kPaginas.toFixed(2)} USD
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoPara600kPaginasHoras.toFixed(1)} horas
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Con Nuevas Funciones</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                      ${costoPara600kPaginasNuevo.toFixed(2)} USD
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tiempoPara600kPaginasNuevoHoras.toFixed(1)} horas
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Gráfica Comparativa de Tiempos */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
        <Typography variant="h5" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 3 }}>
          Comparación de Tiempos por Libro
        </Typography>
        <Box sx={{ height: '500px', position: 'relative' }}>
          <Bar data={chartDataComparativa} options={chartOptionsComparativa} />
        </Box>
      </Paper>

      {/* Gráfica de Porcentaje de Mejora */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
        <Typography variant="h5" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 3 }}>
          Porcentaje de Mejora por Libro
        </Typography>
        <Box sx={{ height: '500px', position: 'relative' }}>
          <Bar data={chartDataPorcentajeMejora} options={chartOptionsPorcentajeMejora} />
        </Box>
      </Paper>

      {/* Comparación Final: Tres Arquitecturas */}
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2, bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper' }}>
        <Stack direction="row" alignItems="center" spacing={2} mb={3}>
          <CompareArrowsIcon sx={{ color: '#4070F4', fontSize: 32 }} />
          <Typography variant="h4" sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', fontWeight: 'bold' }}>
            Comparación Final: Tres Arquitecturas
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Análisis comparativo completo de rendimiento y mejoras
        </Typography>

        <Grid container spacing={3}>
          {/* Arquitectura Antigua */}
          <Grid item xs={12} md={4}>
            <Paper 
              elevation={2} 
              sx={{ 
                p: 3, 
                borderRadius: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f5f5f5',
                border: darkMode === 1 ? '1px solid #444' : '1px solid #ddd',
                height: '100%'
              }}
            >
              <Typography variant="h6" gutterBottom sx={{ color: '#9ca3af', fontWeight: 'bold', mb: 2 }}>
                Arquitectura Antigua
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Total</Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#9ca3af' }}>
                  {tiempoTotalAntiguaHoras.toFixed(2)} horas
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {tiempoTotalAntiguaMin.toFixed(1)} minutos
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Libro</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#9ca3af' }}>
                  {tiempoPromedioAntiguaMin.toFixed(2)} min/libro
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Página</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#9ca3af' }}>
                  {tiempoPromedioPorPaginaAntigua.toFixed(2)} seg/página
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Arquitectura Nueva (Inicial) */}
          <Grid item xs={12} md={4}>
            <Paper 
              elevation={2} 
              sx={{ 
                p: 3, 
                borderRadius: 2, 
                bgcolor: darkMode === 1 ? '#1a3a1a' : '#d1fae5',
                border: '2px solid #22c55e',
                height: '100%',
                position: 'relative'
              }}
            >
              <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    bgcolor: '#22c55e', 
                    color: 'white', 
                    px: 1, 
                    py: 0.5, 
                    borderRadius: 1,
                    fontWeight: 'bold'
                  }}
                >
                  {porcentajeMejoraNuevaVsAntigua.toFixed(1)}% MEJORA
                </Typography>
              </Box>
              <Typography variant="h6" gutterBottom sx={{ color: '#22c55e', fontWeight: 'bold', mb: 2, mt: 3 }}>
                Arquitectura Nueva
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Total</Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {tiempoTotalNuevaHoras.toFixed(2)} horas
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {tiempoTotalNuevaMin.toFixed(1)} minutos
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Libro</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {tiempoPromedioNuevaMin.toFixed(2)} min/libro
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Página</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {tiempoPromedioPorPaginaNueva.toFixed(2)} seg/página
                </Typography>
              </Box>
              <Box sx={{ mt: 2, p: 1.5, bgcolor: darkMode === 1 ? '#0f2f0f' : '#a7f3d0', borderRadius: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 'bold', color: '#15803d' }}>
                  Mejora vs Antigua: {porcentajeMejoraPorPaginaNuevaVsAntigua.toFixed(1)}% por página
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Arquitectura Nueva con Funciones */}
          <Grid item xs={12} md={4}>
            <Paper 
              elevation={2} 
              sx={{ 
                p: 3, 
                borderRadius: 2, 
                bgcolor: darkMode === 1 ? '#3a2a1a' : '#fef3c7',
                border: '2px solid #f59e0b',
                height: '100%',
                position: 'relative'
              }}
            >
              <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                <Typography 
                  variant="caption" 
                  sx={{ 
                    bgcolor: '#f59e0b', 
                    color: 'white', 
                    px: 1, 
                    py: 0.5, 
                    borderRadius: 1,
                    fontWeight: 'bold'
                  }}
                >
                  {porcentajeMejoraNuevaConFuncionesVsAntigua.toFixed(1)}% MEJORA
                </Typography>
              </Box>
              <Typography variant="h6" gutterBottom sx={{ color: '#f59e0b', fontWeight: 'bold', mb: 2, mt: 3 }}>
                Nueva con Funciones
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Total</Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                  {tiempoTotalNuevoHoras.toFixed(2)} horas
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {tiempoTotalNuevoMin.toFixed(1)} minutos
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Libro</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                  {tiempoPromedioNuevoMin.toFixed(2)} min/libro
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Tiempo Promedio/Página</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                  {tiempoPromedioPorPaginaNuevo.toFixed(2)} seg/página
                </Typography>
              </Box>
              <Box sx={{ mt: 2, p: 1.5, bgcolor: darkMode === 1 ? '#2f1f0f' : '#fde68a', borderRadius: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 'bold', color: '#d97706' }}>
                  Mejora vs Antigua: {porcentajeMejoraPorPaginaNuevaConFuncionesVsAntigua.toFixed(1)}% por página
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: '#92400e' }}>
                  vs Nueva: +{porcentajeAumentoTiempoPorPagina.toFixed(1)}% (por funcionalidad adicional)
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Resumen de Porcentajes de Mejora */}
        <Box sx={{ mt: 4, p: 3, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8f9fa', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom sx={{ color: darkMode === 1 ? '#e0e0e0' : '#2c3e50', mb: 3 }}>
            Resumen de Mejoras vs Arquitectura Antigua
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#1a3a1a' : '#d1fae5', borderRadius: 2 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Arquitectura Nueva (Inicial)
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#22c55e' }}>
                  {porcentajeMejoraNuevaVsAntigua.toFixed(1)}%
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Más rápida que la arquitectura antigua
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  {tiempoAhorradoHoras.toFixed(1)} horas ahorradas
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#3a2a1a' : '#fef3c7', borderRadius: 2 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Nueva con Funciones y Filtros
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#f59e0b' }}>
                  {porcentajeMejoraNuevaConFuncionesVsAntigua.toFixed(1)}%
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Más rápida que la arquitectura antigua
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  {((tiempoTotalAntiguaSeg - tiempoTotalNuevoSeg) / 3600).toFixed(1)} horas ahorradas
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte2ENE26;
