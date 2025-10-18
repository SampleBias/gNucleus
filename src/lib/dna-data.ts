import { DnaComponentId } from '@/store/dna-store';
export interface DnaComponentData {
  id: DnaComponentId;
  name: string;
  description: string;
  details: string[];
  colorClass: string;
}
export const dnaData: Record<DnaComponentId, DnaComponentData> = {
  'phosphate-backbone': {
    id: 'phosphate-backbone',
    name: 'Sugar-Phosphate Backbone',
    description: 'Forms the structural framework of nucleic acids, including DNA and RNA.',
    details: [
      "The two backbones run in opposite directions to each other (antiparallel).",
      "Composed of alternating deoxyribose sugar and phosphate groups.",
      "The 5' and 3' notation refers to the carbon number on the sugar ring to which the phosphate group attaches, giving the strand directionality."
    ],
    colorClass: 'fill-dna-backbone',
  },
  'deoxyribose-sugar': {
    id: 'deoxyribose-sugar',
    name: 'Deoxyribose Sugar',
    description: 'A pentose sugar that is a key component of the phosphate backbone of DNA.',
    details: [
      "It is called 'deoxy' because it is missing an oxygen atom on the 2' carbon, distinguishing it from ribose sugar found in RNA.",
      "The nitrogenous bases attach to the 1' carbon of the sugar.",
      "The phosphate group attaches to the 5' carbon, forming the link in the backbone."
    ],
    colorClass: 'fill-dna-backbone',
  },
  'adenine': {
    id: 'adenine',
    name: 'Adenine (A)',
    description: 'A purine base that pairs with Thymine in DNA.',
    details: [
      "Purines are larger, two-ring structures.",
      "Forms two hydrogen bonds with Thymine.",
      "In RNA, Adenine pairs with Uracil (U) instead of Thymine."
    ],
    colorClass: 'fill-dna-adenine',
  },
  'thymine': {
    id: 'thymine',
    name: 'Thymine (T)',
    description: 'A pyrimidine base that pairs with Adenine in DNA.',
    details: [
      "Pyrimidines are smaller, single-ring structures.",
      "Forms two hydrogen bonds with Adenine.",
      "Thymine is replaced by Uracil (U) in RNA."
    ],
    colorClass: 'fill-dna-thymine',
  },
  'guanine': {
    id: 'guanine',
    name: 'Guanine (G)',
    description: 'A purine base that pairs with Cytosine in DNA.',
    details: [
      "Like Adenine, Guanine is a larger, two-ring purine.",
      "Forms three hydrogen bonds with Cytosine, making the G-C bond stronger than the A-T bond.",
      "The higher the G-C content, the more stable the DNA molecule."
    ],
    colorClass: 'fill-dna-guanine',
  },
  'cytosine': {
    id: 'cytosine',
    name: 'Cytosine (C)',
    description: 'A pyrimidine base that pairs with Guanine in DNA.',
    details: [
      "Like Thymine, Cytosine is a smaller, single-ring pyrimidine.",
      "Forms three hydrogen bonds with Guanine.",
      "This strong pairing contributes significantly to the stability of the DNA double helix."
    ],
    colorClass: 'fill-dna-cytosine',
  },
  'hydrogen-bonds': {
    id: 'hydrogen-bonds',
    name: 'Hydrogen Bonds',
    description: 'The weak electrostatic attractions that hold the two strands of the DNA double helix together.',
    details: [
      "These bonds form between the complementary nitrogenous bases.",
      "Adenine and Thymine form two hydrogen bonds.",
      "Guanine and Cytosine form three hydrogen bonds.",
      "While individually weak, the vast number of hydrogen bonds in a DNA molecule provides great stability."
    ],
    colorClass: 'fill-gray-400 dark:fill-gray-600',
  },
  'base-pair-at': {
    id: 'base-pair-at',
    name: 'A-T Base Pair',
    description: 'A complementary pairing of Adenine and Thymine.',
    details: [
      "This is one of the two types of base pairs found in DNA.",
      "They are held together by two hydrogen bonds.",
      "This pairing follows Chargaff's rule, which states that the amount of Adenine in DNA is equal to the amount of Thymine."
    ],
    colorClass: '',
  },
  'base-pair-gc': {
    id: 'base-pair-gc',
    name: 'G-C Base Pair',
    description: 'A complementary pairing of Guanine and Cytosine.',
    details: [
      "This is the second type of base pair found in DNA.",
      "They are held together by three hydrogen bonds, making this pair stronger and more thermally stable than an A-T pair.",
      "DNA with high G-C content has a higher melting temperature."
    ],
    colorClass: '',
  },
};