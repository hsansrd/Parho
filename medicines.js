// Parho medicine list: [brand or name, active ingredient ("" if unsure)].
// Add your own lines at the end. Keep names as printed on the box.
// This is a starter list written by hand. Please check it before relying on it.
const MEDS=[
// pain and fever
["Panadol","paracetamol"],["Calpol","paracetamol"],["Paracetamol","paracetamol"],["Tylenol","paracetamol"],
["Disprin","aspirin"],["Aspirin","aspirin"],["Brufen","ibuprofen"],["Nurofen","ibuprofen"],["Ibuprofen","ibuprofen"],
["Ponstan","mefenamic acid"],["Mefenamic","mefenamic acid"],["Voltaren","diclofenac"],["Voltral","diclofenac"],["Diclofenac","diclofenac"],
["Cataflam","diclofenac potassium"],["Naproxen","naproxen"],["Arinac","ibuprofen and pseudoephedrine"],["Tramal","tramadol"],["Tramadol","tramadol"],["Celebrex","celecoxib"],["Dexibuprofen","dexibuprofen"],["Tercica","dexibuprofen"],["Seractil","dexibuprofen"],["Nimesulide","nimesulide"],["Nise","nimesulide"],["Etoricoxib","etoricoxib"],["Arcoxia","etoricoxib"],
// allergy, cold, chest
["Piriton","chlorphenamine (chlorpheniramine)"],["Chlorphenamine","chlorphenamine"],["Chlorpheniramine","chlorpheniramine"],["Zyrtec","cetirizine"],["Cetirizine","cetirizine"],["Claritin","loratadine"],["Loratadine","loratadine"],
["Telfast","fexofenadine"],["Fexofenadine","fexofenadine"],["Benadryl","diphenhydramine"],["Avil","pheniramine"],["Actifed","triprolidine and pseudoephedrine"],
["Sudafed","pseudoephedrine"],["Ventolin","salbutamol"],["Salbutamol","salbutamol"],["Singulair","montelukast"],["Montelukast","montelukast"],["Phenergan","promethazine"],
// antibiotics and antifungals
["Augmentin","amoxicillin and clavulanic acid"],["Amoxil","amoxicillin"],["Amoxicillin","amoxicillin"],["Flagyl","metronidazole"],["Metronidazole","metronidazole"],
["Ciprofloxacin","ciprofloxacin"],["Ciproxin","ciprofloxacin"],["Zithromax","azithromycin"],["Azithromycin","azithromycin"],["Klaricid","clarithromycin"],["Clarithromycin","clarithromycin"],
["Cefixime","cefixime"],["Suprax","cefixime"],["Cefalexin","cefalexin"],["Keflex","cefalexin"],["Doxycycline","doxycycline"],["Cefuroxime","cefuroxime"],["Zinnat","cefuroxime"],
["Septran","sulfamethoxazole and trimethoprim"],["Cotrimoxazole","sulfamethoxazole and trimethoprim"],["Erythromycin","erythromycin"],["Levofloxacin","levofloxacin"],["Tavanic","levofloxacin"],
["Ceftriaxone","ceftriaxone"],["Rocephin","ceftriaxone"],["Clindamycin","clindamycin"],["Dalacin","clindamycin"],["Fluconazole","fluconazole"],["Diflucan","fluconazole"],
["Canesten","clotrimazole"],["Clotrimazole","clotrimazole"],
// stomach
["Risek","omeprazole"],["Omeprazole","omeprazole"],["Losec","omeprazole"],["Nexium","esomeprazole"],["Nexum","esomeprazole"],["Esomeprazole","esomeprazole"],
["Pantoprazole","pantoprazole"],["Controloc","pantoprazole"],["Lansoprazole","lansoprazole"],["Zantac","ranitidine"],["Ranitidine","ranitidine"],["Famotidine","famotidine"],["Pepcid","famotidine"],
["Motilium","domperidone"],["Domperidone","domperidone"],["Gaviscon","alginate antacid"],["Imodium","loperamide"],["Loperamide","loperamide"],["Buscopan","hyoscine butylbromide"],
["Mebeverine","mebeverine"],["Colofac","mebeverine"],["Dioralyte","oral rehydration salts"],["Metoclopramide","metoclopramide"],["Lactulose","lactulose"],["Duphalac","lactulose"],
// diabetes
["Glucophage","metformin"],["Metformin","metformin"],["Diamicron","gliclazide"],["Gliclazide","gliclazide"],["Amaryl","glimepiride"],["Glimepiride","glimepiride"],
["Januvia","sitagliptin"],["Sitagliptin","sitagliptin"],["Galvus","vildagliptin"],["Vildagliptin","vildagliptin"],["Daonil","glibenclamide"],["Glibenclamide","glibenclamide"],
// heart and blood pressure
["Norvasc","amlodipine"],["Amlodipine","amlodipine"],["Concor","bisoprolol"],["Bisoprolol","bisoprolol"],["Lipitor","atorvastatin"],["Atorvastatin","atorvastatin"],
["Crestor","rosuvastatin"],["Rosuvastatin","rosuvastatin"],["Simvastatin","simvastatin"],["Zocor","simvastatin"],["Cozaar","losartan"],["Losartan","losartan"],
["Lasix","furosemide"],["Furosemide","furosemide"],["Plavix","clopidogrel"],["Clopidogrel","clopidogrel"],["Atenolol","atenolol"],["Tenormin","atenolol"],
["Lisinopril","lisinopril"],["Zestril","lisinopril"],["Valsartan","valsartan"],["Diovan","valsartan"],["Telmisartan","telmisartan"],["Micardis","telmisartan"],
["Warfarin","warfarin"],["Digoxin","digoxin"],["Inderal","propranolol"],["Propranolol","propranolol"],["Spironolactone","spironolactone"],["Aldactone","spironolactone"],
// steroids, thyroid
["Prednisolone","prednisolone"],["Dexamethasone","dexamethasone"],["Hydrocortisone","hydrocortisone"],["Levothyroxine","levothyroxine"],["Eltroxin","levothyroxine"],["Thyroxine","levothyroxine"],
// nerves, sleep, mood
["Xanax","alprazolam"],["Alprazolam","alprazolam"],["Diazepam","diazepam"],["Valium","diazepam"],["Lexotanil","bromazepam"],["Bromazepam","bromazepam"],
["Rivotril","clonazepam"],["Clonazepam","clonazepam"],["Tegretol","carbamazepine"],["Carbamazepine","carbamazepine"],["Gabapentin","gabapentin"],["Neurontin","gabapentin"],
["Lyrica","pregabalin"],["Pregabalin","pregabalin"],["Sertraline","sertraline"],["Lustral","sertraline"],["Prozac","fluoxetine"],["Fluoxetine","fluoxetine"],
["Escitalopram","escitalopram"],["Cipralex","escitalopram"],
// vitamins and minerals
["Neurobion","vitamins B1, B6 and B12"],["Surbex",""],["Folic","folic acid"],["Cac-1000","calcium"],["Vigantol","vitamin D3"],["Cholecalciferol","vitamin D3"],
// other
["Albendazole","albendazole"],["Zentel","albendazole"],["Mebendazole","mebendazole"],["Vermox","mebendazole"],["Ivermectin","ivermectin"],["Allopurinol","allopurinol"],
["Zyloric","allopurinol"],["Colchicine","colchicine"],["Chloroquine","chloroquine"],["Coartem","artemether and lumefantrine"],["Duphaston","dydrogesterone"]
];
