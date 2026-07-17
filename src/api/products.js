const products = [
  { id: 1, name: 'Panado Tablets 500mg', category: 'Medicine', price: 14.99, stock: 250, activeIngredient: 'Paracetamol', prescriptionRequired: false },
  { id: 2, name: 'All-in-One Cold & Flu Tablets', category: 'Medicine', price: 69.99, stock: 80, activeIngredient: 'Paracetamol, Pseudoephedrine, Chlorpheniramine', prescriptionRequired: false },
  { id: 3, name: 'Voltaren Emulgel 50g', category: 'Medicine', price: 89.99, stock: 60, activeIngredient: 'Diclofenac Diethylamine', prescriptionRequired: false },
  { id: 4, name: 'Myprodol Tablets', category: 'Medicine', price: 49.99, stock: 120, activeIngredient: 'Ibuprofen, Paracetamol, Codeine', prescriptionRequired: false },
  { id: 5, name: 'Dovate Cream 30g', category: 'Medicine', price: 34.99, stock: 45, activeIngredient: 'Clobetasol Propionate', prescriptionRequired: false },
  { id: 6, name: 'Eurax Cream 50g', category: 'Medicine', price: 64.99, stock: 55, activeIngredient: 'Crotamiton', prescriptionRequired: false },
  { id: 7, name: 'Adco-Dol Tablets', category: 'Medicine', price: 29.99, stock: 100, activeIngredient: 'Paracetamol, Codeine', prescriptionRequired: false },
  { id: 8, name: 'Tears Naturale Eye Drops', category: 'Medicine', price: 129.99, stock: 35, activeIngredient: 'Hypromellose, Dextran', prescriptionRequired: false },
  { id: 9, name: 'Rheumacin Tablets', category: 'Medicine', price: 54.99, stock: 70, activeIngredient: 'Ibuprofen', prescriptionRequired: false },
  { id: 10, name: 'Tenox Tablets 20mg', category: 'Medicine', price: 39.99, stock: 90, activeIngredient: 'Aceclofenac', prescriptionRequired: false },
  { id: 11, name: 'Calamine Lotion 200ml', category: 'Medicine', price: 24.99, stock: 140, activeIngredient: 'Calamine, Zinc Oxide', prescriptionRequired: false },
  { id: 12, name: 'Savlon Antiseptic Cream 30g', category: 'Medicine', price: 19.99, stock: 110, activeIngredient: 'Cetrimide, Chlorhexidine Gluconate', prescriptionRequired: false },
  { id: 13, name: 'Betadine Antiseptic Solution 100ml', category: 'Medicine', price: 59.99, stock: 65, activeIngredient: 'Povidone-Iodine', prescriptionRequired: false },
  { id: 14, name: 'Panado Paediatric Syrup', category: 'Medicine', price: 59.99, stock: 50, activeIngredient: 'Paracetamol', prescriptionRequired: false },
  { id: 15, name: 'Allergex Tablets', category: 'Medicine', price: 44.99, stock: 95, activeIngredient: 'Chlorpheniramine Maleate', prescriptionRequired: false },
  { id: 16, name: 'Ciphrox Tablets 250mg', category: 'Medicine', price: 199.99, stock: 40, activeIngredient: 'Ciprofloxacin', prescriptionRequired: true },
  { id: 17, name: 'Amoxicillin Capsules 250mg', category: 'Medicine', price: 89.99, stock: 75, activeIngredient: 'Amoxicillin', prescriptionRequired: true },
  { id: 18, name: 'Zocor Tablets 20mg', category: 'Medicine', price: 249.99, stock: 30, activeIngredient: 'Simvastatin', prescriptionRequired: true },
  { id: 19, name: 'Eprex Injection', category: 'Medicine', price: 899.99, stock: 15, activeIngredient: 'Epoetin Alfa', prescriptionRequired: true },
  { id: 20, name: 'Losartan Tablets 50mg', category: 'Medicine', price: 69.99, stock: 100, activeIngredient: 'Losartan Potassium', prescriptionRequired: true },
  { id: 21, name: 'Metformin Tablets 500mg', category: 'Medicine', price: 39.99, stock: 150, activeIngredient: 'Metformin Hydrochloride', prescriptionRequired: true },
  { id: 22, name: 'Amlodipine Tablets 5mg', category: 'Medicine', price: 34.99, stock: 120, activeIngredient: 'Amlodipine Besylate', prescriptionRequired: true },
  { id: 23, name: 'Omeprazole Capsules 20mg', category: 'Medicine', price: 29.99, stock: 180, activeIngredient: 'Omeprazole', prescriptionRequired: false },
  { id: 24, name: 'Ranitidine Tablets 150mg', category: 'Medicine', price: 24.99, stock: 90, activeIngredient: 'Ranitidine Hydrochloride', prescriptionRequired: false },
  { id: 25, name: 'Diazepam Tablets 5mg', category: 'Medicine', price: 49.99, stock: 60, activeIngredient: 'Diazepam', prescriptionRequired: true },
  { id: 26, name: 'Salbutamol Inhaler 100mcg', category: 'Medicine', price: 119.99, stock: 45, activeIngredient: 'Salbutamol Sulfate', prescriptionRequired: true },
  { id: 27, name: 'Fluticasone Nasal Spray', category: 'Medicine', price: 189.99, stock: 35, activeIngredient: 'Fluticasone Propionate', prescriptionRequired: true },
  { id: 28, name: 'Cetirizine Tablets 10mg', category: 'Medicine', price: 19.99, stock: 200, activeIngredient: 'Cetirizine Hydrochloride', prescriptionRequired: false },
  { id: 29, name: 'Loratadine Tablets 10mg', category: 'Medicine', price: 24.99, stock: 160, activeIngredient: 'Loratadine', prescriptionRequired: false },
  { id: 30, name: 'Mebendazole Tablets 100mg', category: 'Medicine', price: 29.99, stock: 85, activeIngredient: 'Mebendazole', prescriptionRequired: false },
  { id: 31, name: 'Multivitamin Tablets', category: 'Supplement', price: 79.99, stock: 130, activeIngredient: 'Vitamin A, B-Complex, C, D, E, Zinc', prescriptionRequired: false },
  { id: 32, name: 'Vitamin D3 1000IU Tablets', category: 'Supplement', price: 69.99, stock: 200, activeIngredient: 'Cholecalciferol', prescriptionRequired: false },
  { id: 33, name: 'Omega-3 Fish Oil 1000mg', category: 'Supplement', price: 119.99, stock: 90, activeIngredient: 'Eicosapentaenoic Acid, Docosahexaenoic Acid', prescriptionRequired: false },
  { id: 34, name: 'Calcium + Vitamin D Tablets', category: 'Supplement', price: 89.99, stock: 110, activeIngredient: 'Calcium Carbonate, Cholecalciferol', prescriptionRequired: false },
  { id: 35, name: 'Glucosamine Sulphate 1500mg', category: 'Supplement', price: 159.99, stock: 75, activeIngredient: 'Glucosamine Sulphate Potassium Chloride', prescriptionRequired: false },
  { id: 36, name: 'Iron Tablets 200mg', category: 'Supplement', price: 49.99, stock: 140, activeIngredient: 'Ferrous Sulphate', prescriptionRequired: false },
  { id: 37, name: 'Zinc Tablets 25mg', category: 'Supplement', price: 39.99, stock: 170, activeIngredient: 'Zinc Gluconate', prescriptionRequired: false },
  { id: 38, name: 'Vitamin C 1000mg Effervescent', category: 'Supplement', price: 54.99, stock: 130, activeIngredient: 'Ascorbic Acid', prescriptionRequired: false },
  { id: 39, name: 'Vitamin B-Complex Tablets', category: 'Supplement', price: 44.99, stock: 160, activeIngredient: 'Thiamine, Riboflavin, Niacin, B6, B12', prescriptionRequired: false },
  { id: 40, name: 'Co-Enzyme Q10 100mg', category: 'Supplement', price: 179.99, stock: 55, activeIngredient: 'Ubidecarenone', prescriptionRequired: false },
  { id: 41, name: 'Probiotic 30 Capsules', category: 'Supplement', price: 149.99, stock: 65, activeIngredient: 'Lactobacillus Acidophilus, Bifidobacterium', prescriptionRequired: false },
  { id: 42, name: 'Echinacea Tablets 30s', category: 'Supplement', price: 89.99, stock: 80, activeIngredient: 'Echinacea Purpurea Extract', prescriptionRequired: false },
  { id: 43, name: 'Garlic Tablets 90s', category: 'Supplement', price: 69.99, stock: 95, activeIngredient: 'Garlic Oil Powder', prescriptionRequired: false },
  { id: 44, name: 'Selenium Tablets 100mcg', category: 'Supplement', price: 59.99, stock: 100, activeIngredient: 'Selenium Yeast', prescriptionRequired: false },
  { id: 45, name: 'Magnesium Tablets 300mg', category: 'Supplement', price: 64.99, stock: 120, activeIngredient: 'Magnesium Oxide', prescriptionRequired: false },
  { id: 46, name: 'Cod Liver Oil 100 Capsules', category: 'Supplement', price: 99.99, stock: 70, activeIngredient: 'Cod Liver Oil, Vitamins A and D', prescriptionRequired: false },
  { id: 47, name: 'Evening Primrose Oil 500mg', category: 'Supplement', price: 129.99, stock: 60, activeIngredient: 'Oenothera Biennis Oil', prescriptionRequired: false },
  { id: 48, name: 'Kelp Tablets 120s', category: 'Supplement', price: 54.99, stock: 85, activeIngredient: 'Brown Seaweed Extract', prescriptionRequired: false },
  { id: 49, name: 'Folic Acid Tablets 5mg', category: 'Supplement', price: 29.99, stock: 200, activeIngredient: 'Folic Acid', prescriptionRequired: false },
  { id: 50, name: 'Melatonin 3mg Tablets', category: 'Supplement', price: 89.99, stock: 75, activeIngredient: 'Melatonin', prescriptionRequired: false },
  { id: 51, name: 'Digital Thermometer', category: 'Equipment', price: 79.99, stock: 100, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 52, name: 'Blood Pressure Monitor', category: 'Equipment', price: 499.99, stock: 25, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 53, name: 'Glucometer with Test Strips', category: 'Equipment', price: 349.99, stock: 20, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 54, name: 'Nebuliser Machine', category: 'Equipment', price: 899.99, stock: 15, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 55, name: 'Pulse Oximeter', category: 'Equipment', price: 249.99, stock: 40, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 56, name: 'Infrared Thermometer Gun', category: 'Equipment', price: 199.99, stock: 50, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 57, name: 'Compression Stockings Class 2', category: 'Equipment', price: 149.99, stock: 35, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 58, name: 'Walking Frame with Wheels', category: 'Equipment', price: 1199.99, stock: 10, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 59, name: 'Hospital Bed Side Locker', category: 'Equipment', price: 799.99, stock: 12, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 60, name: 'Wheelchair Standard', category: 'Equipment', price: 2499.99, stock: 8, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 61, name: 'Stethoscope', category: 'Equipment', price: 299.99, stock: 30, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 62, name: 'Digital Weighing Scale', category: 'Equipment', price: 149.99, stock: 45, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 63, name: 'Baby Scale Digital', category: 'Equipment', price: 349.99, stock: 20, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 64, name: 'Blood Pressure Cuff Large', category: 'Equipment', price: 129.99, stock: 55, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 65, name: 'Thermometer Ear Digital', category: 'Equipment', price: 249.99, stock: 30, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 66, name: 'Hearing Aid Battery Size 10', category: 'Equipment', price: 29.99, stock: 200, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 67, name: 'Hearing Aid Battery Size 13', category: 'Equipment', price: 29.99, stock: 200, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 68, name: 'Hearing Aid Battery Size 312', category: 'Equipment', price: 29.99, stock: 200, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 69, name: 'Surgical Masks Pack of 50', category: 'Equipment', price: 49.99, stock: 150, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 70, name: 'Nitrile Gloves Pack of 100', category: 'Equipment', price: 59.99, stock: 120, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 71, name: 'First Aid Kit Large', category: 'Equipment', price: 199.99, stock: 40, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 72, name: 'Hot Water Bottle 2L', category: 'Equipment', price: 49.99, stock: 80, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 73, name: 'Ice Pack Reusable', category: 'Equipment', price: 39.99, stock: 90, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 74, name: 'Crutches Adjustable Pair', category: 'Equipment', price: 149.99, stock: 25, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 75, name: 'Walking Stick Adjustable', category: 'Equipment', price: 89.99, stock: 35, activeIngredient: 'N/A', prescriptionRequired: false },
  { id: 76, name: 'Diclofenac Gel 50g', category: 'Medicine', price: 79.99, stock: 80, activeIngredient: 'Diclofenac Sodium', prescriptionRequired: false },
  { id: 77, name: 'Arnica Cream 100g', category: 'Medicine', price: 89.99, stock: 65, activeIngredient: 'Arnica Montana Extract', prescriptionRequired: false },
  { id: 78, name: 'Canesten Vaginal Cream 20g', category: 'Medicine', price: 59.99, stock: 70, activeIngredient: 'Clotrimazole', prescriptionRequired: false },
  { id: 79, name: 'Daktarin Cream 30g', category: 'Medicine', price: 54.99, stock: 75, activeIngredient: 'Miconazole Nitrate', prescriptionRequired: false },
  { id: 80, name: 'Vicks VapoRub 50g', category: 'Medicine', price: 39.99, stock: 100, activeIngredient: 'Menthol, Camphor, Eucalyptus Oil', prescriptionRequired: false },
  { id: 81, name: 'Prospan Cough Syrup 100ml', category: 'Medicine', price: 109.99, stock: 50, activeIngredient: 'Dry Ivy Leaf Extract', prescriptionRequired: false },
  { id: 82, name: 'Broncho-Vaxom Syrup', category: 'Medicine', price: 179.99, stock: 40, activeIngredient: 'Bacterial Lysates', prescriptionRequired: false },
  { id: 83, name: 'Ibuprofen Syrup 100ml', category: 'Medicine', price: 44.99, stock: 85, activeIngredient: 'Ibuprofen', prescriptionRequired: false },
  { id: 84, name: 'Gaviscon Double Action Liquid', category: 'Medicine', price: 69.99, stock: 95, activeIngredient: 'Sodium Alginate, Sodium Bicarbonate', prescriptionRequired: false },
  { id: 85, name: 'Laxette Syrup 150ml', category: 'Medicine', price: 54.99, stock: 60, activeIngredient: 'Sodium Picosulfate', prescriptionRequired: false },
  { id: 86, name: 'Creon Capsules 10000 units', category: 'Medicine', price: 449.99, stock: 25, activeIngredient: 'Pancreatin', prescriptionRequired: true },
  { id: 87, name: 'Lactulose Solution 500ml', category: 'Medicine', price: 89.99, stock: 55, activeIngredient: 'Lactulose', prescriptionRequired: false },
  { id: 88, name: 'Motilium Tablets 10mg', category: 'Medicine', price: 59.99, stock: 70, activeIngredient: 'Domperidone', prescriptionRequired: true },
  { id: 89, name: 'Maxolon Tablets 10mg', category: 'Medicine', price: 49.99, stock: 80, activeIngredient: 'Metoclopramide', prescriptionRequired: true },
  { id: 90, name: 'Stugeron Tablets 25mg', category: 'Medicine', price: 54.99, stock: 65, activeIngredient: 'Cinnarizine', prescriptionRequired: false },
  { id: 91, name: 'Vita-Kids Multivitamin Gummies', category: 'Supplement', price: 119.99, stock: 70, activeIngredient: 'Vitamin A, C, D, E, B-Complex, Zinc', prescriptionRequired: false },
  { id: 92, name: 'Immunity Shield Tablets', category: 'Supplement', price: 139.99, stock: 55, activeIngredient: 'Echinacea, Vitamin C, Zinc, Selenium', prescriptionRequired: false },
  { id: 93, name: 'Omega-3 Krill Oil 500mg', category: 'Supplement', price: 189.99, stock: 50, activeIngredient: 'Phospholipids, Astaxanthin', prescriptionRequired: false },
  { id: 94, name: 'Collagen Peptides Powder 200g', category: 'Supplement', price: 199.99, stock: 45, activeIngredient: 'Hydrolysed Collagen Peptides', prescriptionRequired: false },
  { id: 95, name: 'Biotin Hair Skin Nails 5000mcg', category: 'Supplement', price: 99.99, stock: 80, activeIngredient: 'Biotin', prescriptionRequired: false },
  { id: 96, name: 'Spirulina Tablets 90s', category: 'Supplement', price: 109.99, stock: 60, activeIngredient: 'Spirulina Platensis', prescriptionRequired: false },
  { id: 97, name: 'Turmeric Curcumin 95 Tablets', category: 'Supplement', price: 149.99, stock: 50, activeIngredient: 'Curcuminoids', prescriptionRequired: false },
  { id: 98, name: 'Whey Protein Powder 1kg', category: 'Supplement', price: 299.99, stock: 40, activeIngredient: 'Whey Protein Concentrate', prescriptionRequired: false },
  { id: 99, name: 'Branched Chain Amino Acids 120 Caps', category: 'Supplement', price: 229.99, stock: 45, activeIngredient: 'Leucine, Isoleucine, Valine', prescriptionRequired: false },
  { id: 100, name: 'Green Tea Extract 500mg', category: 'Supplement', price: 119.99, stock: 65, activeIngredient: 'Camellia Sinensis Extract', prescriptionRequired: false },
];

function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProducts({ search = '', category = '' } = {}) {
  await delay(200);
  let result = [...products];
  if (search) {
    const term = search.toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(term));
  }
  if (category) {
    result = result.filter((p) => p.category === category);
  }
  return result;
}

export async function getProduct(id) {
  await delay(150);
  const product = products.find((p) => p.id === Number(id));
  if (!product) throw new Error('Product not found');
  return product;
}

export async function createProduct(data) {
  await delay(250);
  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    ...data,
    stock: Number(data.stock) || 0,
    price: Number(data.price) || 0,
  };
  products.push(newProduct);
  return newProduct;
}
