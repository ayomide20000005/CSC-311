
import { StudyQuestion } from './types';

export const studyData: StudyQuestion[] = [
  {
    id: 1,
    title: "Concept of Fuzzy Logic",
    content: [
      "Fuzzy Logic is a mathematical framework that deals with uncertainty by mimicking human reasoning. Unlike classical logic which is binary (0 or 1), fuzzy logic allows for 'degrees of truth' between 0 and 1.",
      "Classical (Boolean) Logic: Crisp boundaries. Something is either true or false. Example: 'Is the water hot?' (Yes/No).",
      "Fuzzy Logic: Continuous boundaries. Example: 'How hot is the water?' (0.7 hot, 0.3 warm).",
      "Real-world Applicability: Used in automated control systems like washing machines (sensing dirt levels) and air conditioners (adjusting cooling based on occupancy)."
    ]
  },
  {
    id: 2,
    title: "Classical vs. Fuzzy Set Theory",
    content: [
      "Classical Set Theory (Crisp Sets) uses binary membership: an element belongs to a set or it doesn't.",
      "Fuzzy Set Theory extends this by allowing partial membership through a membership function."
    ],
    subsections: [
      {
        title: "Types of Classical Sets",
        content: "Finite (countable elements), Infinite (uncountable), Subset (contained within another), Universal (all possible elements), Empty (null set).",
      },
      {
        title: "Relevance & Extension",
        content: "Fuzzy sets generalize classical sets. If membership values are restricted to {0, 1}, a fuzzy set becomes a classical set."
      }
    ]
  },
  {
    id: 3,
    title: "Definition & Math Representation",
    content: [
      "A fuzzy set 'A' in a universe of discourse 'U' is characterized by a membership function μA(x) which associates each element x with a real number in the interval [0, 1].",
      "Mathematical Representation:"
    ],
    subsections: [
      {
        title: "Discrete Universe",
        content: "Represented as a sum: A = Σ μA(xi) / xi. Example: Tall Men = {0.2/5.5, 0.5/5.8, 1.0/6.2}."
      },
      {
        title: "Continuous Universe",
        content: "Represented as an integral: A = ∫ μA(x) / x. Example: A temperature range defined by a smooth curve."
      }
    ]
  },
  {
    id: 4,
    title: "Membership Functions & Regions",
    diagramType: 'triangle',
    content: [
      "Membership Functions (MF) represent the fuzziness visually by mapping inputs to degrees of membership."
    ],
    subsections: [
      {
        title: "Core, Support, and Boundary",
        content: "Core: The region where μA(x) = 1. Support: The region where μA(x) > 0. Boundary: The region where 0 < μA(x) < 1.",
      },
      {
        title: "Role in Fuzziness",
        content: "The shape of the MF (Triangular, Trapezoidal, Gaussian) determines how transition happens between full membership and non-membership."
      }
    ]
  },
  {
    id: 5,
    title: "Fuzzification & Defuzzification",
    content: [
      "Fuzzification: Converting crisp input data into fuzzy sets using membership functions.",
      "Defuzzification: Converting a fuzzy result back into a single crisp output value."
    ],
    subsections: [
      {
        title: "Fuzzification Methods",
        content: "1. Intuitive Method (expert knowledge). 2. Rank Ordering (assigning relative importance). Applicable in initial sensor reading mapping.",
      },
      {
        title: "Defuzzification Methods",
        content: "1. Centroid Method (COA): Calculates the center of gravity of the fuzzy set. 2. Mean of Maximum (MOM): Average of values with max membership. COA is widely used for smooth control signals."
      }
    ]
  },
  {
    id: 6,
    title: "Approximate Reasoning",
    content: [
      "Approximate reasoning handles scenarios where variables are linguistic rather than numeric (e.g., 'very hot' instead of 40°C)."
    ],
    subsections: [
      {
        title: "Fuzzy IF-THEN Rules",
        content: "Structure: IF (Antecedent) THEN (Consequent). Interpretation involves fuzzy implication and aggregation. Example: IF temperature is HOT THEN speed is FAST."
      },
      {
        title: "Modes of Reasoning",
        content: "Categorical (general facts), Syllogistic (inference from multiple rules), and Dispositional (usual patterns)."
      }
    ]
  },
  {
    id: 7,
    title: "Supervised Learning in ANN",
    diagramType: 'neural',
    content: [
      "Supervised learning trains a network using labeled datasets (pairs of input and desired output)."
    ],
    subsections: [
      {
        title: "Training Process",
        content: "1. Feedforward input. 2. Calculate error (Target - Actual). 3. Adjust weights via Backpropagation. 4. Repeat until error is minimized.",
      },
      {
        title: "Practical Applications",
        content: "1. Image Classification (Labeling objects in photos). 2. Financial Forecasting (Predicting stock prices based on historical labels)."
      }
    ]
  },
  {
    id: 8,
    title: "Unsupervised Learning",
    content: [
      "Unsupervised learning deals with unlabeled data. The network must find underlying patterns or structures on its own without feedback."
    ],
    subsections: [
      {
        title: "Differences from Supervised",
        content: "No teacher/target output. Focuses on similarity grouping rather than error correction.",
      },
      {
        title: "Advantages",
        content: "1. Discovery of hidden structures (clustering). 2. No need for expensive manually-labeled datasets."
      }
    ]
  },
  {
    id: 9,
    title: "Winner-Takes-All Principle",
    content: [
      "Winner-Takes-All (Competitive Learning) is an unsupervised learning strategy where neurons compete for the right to respond to an input."
    ],
    subsections: [
      {
        title: "Mechanism",
        content: "The neuron whose weight vector is closest (typically Euclidean distance) to the input vector wins.",
      },
      {
        title: "Weight Update",
        content: "Only the winning neuron's weights are adjusted to move closer to the input. Others remain unchanged to ensure neurons specialize in different patterns."
      }
    ]
  },
  {
    id: 10,
    title: "K-means Clustering Algorithm",
    diagramType: 'clustering',
    content: [
      "K-means is an iterative algorithm that partitions data into 'K' distinct non-overlapping clusters."
    ],
    subsections: [
      {
        title: "Steps",
        content: "1. Initialize K centroids randomly. 2. Assignment: Assign each point to the nearest centroid. 3. Update: Recompute centroid as the mean of its assigned points. 4. Repeat until convergence.",
      }
    ]
  },
  {
    id: 11,
    title: "Artificial Neural Networks (ANN)",
    content: [
      "An ANN is a computational model inspired by the structure and functional aspects of biological neural networks (brain).",
      "Biological Inspiration: Neurons receive signals (Dendrites), process them (Cell Body), and transmit them (Axon)."
    ],
    subsections: [
      {
        title: "Major Building Blocks",
        content: "1. Network Topology: The arrangement of neurons (Layers, Feedforward, Recurrent). 2. Learning Process: Methods of adjusting weights. 3. Activation Functions: Non-linear functions (Sigmoid, ReLU) that decide if a neuron fires."
      }
    ]
  },
  {
    id: 12,
    title: "Backpropagation Neural Network (BPN)",
    content: [
      "BPN is a multilayer feedforward network used for supervised learning, focusing on error minimization."
    ],
    subsections: [
      {
        title: "Architecture",
        content: "Consists of an Input Layer, one or more Hidden Layers, and an Output Layer. Connections are unidirectional.",
      },
      {
        title: "Training Phases",
        content: "1. Feedforward: Input propagates to output. 2. Error Calculation: Measuring distance from target. 3. Backpropagation: Error flows backward to calculate weight gradients. 4. Weight Update: Adjusting weights using gradient descent."
      }
    ]
  }
];
