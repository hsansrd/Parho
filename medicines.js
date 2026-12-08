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

// added after testing: Entox is from a tested box (check the exact name on yours); the rest are plain ingredient names
MEDS.push(["Entox","attapulgite"],["Attapulgite","attapulgite"],["Kaolin","kaolin"],["Simethicone","simethicone"],["Charcoal","activated charcoal"],["Bismuth","bismuth"],
["Ondansetron","ondansetron"],["Racecadotril","racecadotril"],["Sucralfate","sucralfate"],["Bisacodyl","bisacodyl"],["Senna","senna"],["Ispaghula","ispaghula husk"],
["Tinidazole","tinidazole"],["Ornidazole","ornidazole"],["Secnidazole","secnidazole"],["Nitazoxanide","nitazoxanide"],["Ofloxacin","ofloxacin"],["Norfloxacin","norfloxacin"],
["Cefpodoxime","cefpodoxime"],["Cefdinir","cefdinir"],["Dextromethorphan","dextromethorphan"],["Guaifenesin","guaifenesin"],["Bromhexine","bromhexine"],["Ambroxol","ambroxol"],
["Acetylcysteine","acetylcysteine"],["Carbocisteine","carbocisteine"],["Budesonide","budesonide"],["Fluticasone","fluticasone"],["Hydroxyzine","hydroxyzine"],
["Levocetirizine","levocetirizine"],["Desloratadine","desloratadine"],["Cinnarizine","cinnarizine"],["Betahistine","betahistine"],["Itopride","itopride"],["Rabeprazole","rabeprazole"],
["Ketorolac","ketorolac"],["Piroxicam","piroxicam"],["Meloxicam","meloxicam"],["Tizanidine","tizanidine"],["Methocarbamol","methocarbamol"],["Orphenadrine","orphenadrine"],
["Baclofen","baclofen"],["Ascorbic","ascorbic acid (vitamin C)"],["Multivitamin","multivitamin"]);
// batch 3: well-known brands and plain ingredient names (please spot-check)
MEDS.push(["Dolo","paracetamol"],["Crocin","paracetamol"],["Combiflam","ibuprofen and paracetamol"],["Omez","omeprazole"],["Rantac","ranitidine"],
["Betnovate","betamethasone"],["Dermovate","clobetasol"],["Fucidin","fusidic acid"],["Bactroban","mupirocin"],["Neosporin","neomycin, bacitracin and polymyxin"],
["Lamictal","lamotrigine"],["Lamotrigine","lamotrigine"],["Keppra","levetiracetam"],["Levetiracetam","levetiracetam"],["Epilim","sodium valproate"],["Depakine","sodium valproate"],
["Risperdal","risperidone"],["Risperidone","risperidone"],["Seroquel","quetiapine"],["Quetiapine","quetiapine"],["Zyprexa","olanzapine"],["Olanzapine","olanzapine"],
["Abilify","aripiprazole"],["Aripiprazole","aripiprazole"],["Amitriptyline","amitriptyline"],["Mirtazapine","mirtazapine"],["Zolpidem","zolpidem"],["Ambien","zolpidem"],
["Viagra","sildenafil"],["Sildenafil","sildenafil"],["Cialis","tadalafil"],["Tadalafil","tadalafil"],["Finasteride","finasteride"],["Tamsulosin","tamsulosin"],["Omnic","tamsulosin"],
["Metoprolol","metoprolol"],["Betaloc","metoprolol"],["Nifedipine","nifedipine"],["Adalat","nifedipine"],["Diltiazem","diltiazem"],["Verapamil","verapamil"],
["Ramipril","ramipril"],["Tritace","ramipril"],["Enalapril","enalapril"],["Captopril","captopril"],["Candesartan","candesartan"],["Irbesartan","irbesartan"],["Aprovel","irbesartan"],
["Olmesartan","olmesartan"],["Ezetimibe","ezetimibe"],["Ezetrol","ezetimibe"],["Fenofibrate","fenofibrate"],["Gemfibrozil","gemfibrozil"],["Pravastatin","pravastatin"],
["Rivaroxaban","rivaroxaban"],["Xarelto","rivaroxaban"],["Apixaban","apixaban"],["Eliquis","apixaban"],["Enoxaparin","enoxaparin"],["Clexane","enoxaparin"],
["Pioglitazone","pioglitazone"],["Actos","pioglitazone"],["Empagliflozin","empagliflozin"],["Jardiance","empagliflozin"],["Dapagliflozin","dapagliflozin"],["Forxiga","dapagliflozin"],
["Linagliptin","linagliptin"],["Trajenta","linagliptin"],["Carbimazole","carbimazole"],["Alendronate","alendronic acid"],["Fosamax","alendronic acid"],
["Tranexamic","tranexamic acid"],["Cyklokapron","tranexamic acid"],["Misoprostol","misoprostol"],["Cytotec","misoprostol"],["Letrozole","letrozole"],["Femara","letrozole"],
["Clomiphene","clomifene"],["Clomid","clomifene"],["Norethisterone","norethisterone"],["Linezolid","linezolid"],["Vancomycin","vancomycin"],["Meropenem","meropenem"],
["Merrem","meropenem"],["Amikacin","amikacin"],["Gentamicin","gentamicin"],["Isoniazid","isoniazid"],["Rifampicin","rifampicin"],["Pyrazinamide","pyrazinamide"],
["Ethambutol","ethambutol"],["Acyclovir","aciclovir"],["Zovirax","aciclovir"],["Valacyclovir","valaciclovir"],["Valtrex","valaciclovir"],["Oseltamivir","oseltamivir"],
["Tamiflu","oseltamivir"],["Terbinafine","terbinafine"],["Lamisil","terbinafine"],["Itraconazole","itraconazole"],["Ketoconazole","ketoconazole"],["Nystatin","nystatin"],
["Praziquantel","praziquantel"],["Hydroxychloroquine","hydroxychloroquine"],["Plaquenil","hydroxychloroquine"],["Sulfasalazine","sulfasalazine"],["Azathioprine","azathioprine"],
["Methotrexate","methotrexate"],["Prednisone","prednisone"],["Methylprednisolone","methylprednisolone"],["Medrol","methylprednisolone"],["Theophylline","theophylline"],
["Ipratropium","ipratropium"],["Atrovent","ipratropium"],["Tiotropium","tiotropium"],["Spiriva","tiotropium"],["Seretide","salmeterol and fluticasone"],
["Symbicort","budesonide and formoterol"],["Lithium","lithium"],["Melatonin","melatonin"]);

// batch 4: Hidrasec, then plain ingredient names (WHO essential-medicine style) so a readable ingredient still gets matched
MEDS.push(["Hidrasec","racecadotril"]);
"Acetaminophen Codeine Morphine Ampicillin Flucloxacillin Cloxacillin Cefazolin Cefotaxime Ceftazidime Cefadroxil Cefaclor Cefprozil Cefepime Imipenem Ertapenem Tetracycline Minocycline Roxithromycin Spiramycin Moxifloxacin Trimethoprim Nitrofurantoin Fosfomycin Colistin Chloramphenicol Rifaximin Dapsone Pyrimethamine Primaquine Quinine Mefloquine Artesunate Artemether Lumefantrine Niclosamide Pyrantel Permethrin Griseofulvin Amphotericin Voriconazole Zidovudine Lamivudine Tenofovir Efavirenz Dolutegravir Abacavir Nevirapine Sofosbuvir Daclatasvir Entecavir Ribavirin Famciclovir Hydralazine Methyldopa Labetalol Carvedilol Nebivolol Indapamide Chlorthalidone Amiloride Torasemide Isosorbide Nitroglycerin Ivabradine Amiodarone Flecainide Ticagrelor Prasugrel Dipyridamole Pentoxifylline Nicorandil Trimetazidine Ranolazine Eplerenone Repaglinide Glipizide Nateglinide Semaglutide Liraglutide Insulin Orlistat Terbutaline Formoterol Salmeterol Beclometasone Mometasone Doxofylline Aminophylline Pseudoephedrine Phenylephrine Triprolidine Dexchlorpheniramine Bilastine Rupatadine Ebastine Ketotifen Azelastine Xylometazoline Oxymetazoline Dexlansoprazole Prucalopride Mesalazine Ursodeoxycholic Glycopyrronium Dicycloverine Drotaverine Trimebutine Macrogol Phenytoin Phenobarbital Valproate Topiramate Oxcarbazepine Lacosamide Clobazam Lorazepam Midazolam Haloperidol Chlorpromazine Clozapine Amisulpride Lurasidone Paroxetine Citalopram Venlafaxine Duloxetine Bupropion Trazodone Buspirone Donepezil Memantine Levodopa Carbidopa Pramipexole Ropinirole Trihexyphenidyl Sumatriptan Rizatriptan Flunarizine Naltrexone Atomoxetine Fludrocortisone Betamethasone Triamcinolone Estradiol Tamoxifen Anastrozole Cabergoline Bromocriptine Desmopressin Propylthiouracil Calcitriol Raloxifene Ibandronate Risedronate Levonorgestrel Drospirenone Ethinylestradiol Medroxyprogesterone Methylergometrine Oxybutynin Solifenacin Tolterodine Mirabegron Dutasteride Alfuzosin Doxazosin Prazosin Terazosin Cyanocobalamin Pyridoxine Thiamine Nicotinamide Hydroxyurea Deferasirox Phytomenadione Febuxostat Leflunomide Cyclosporine Tacrolimus Mycophenolate Isotretinoin Acitretin Minoxidil Clobetasol Tretinoin Adapalene Povidone Chlorhexidine Calamine Lidocaine Bupivacaine Atropine Adrenaline Epinephrine Naloxone Promethazine Prochlorperazine Granisetron Meclizine Dimenhydrinate Timolol Latanoprost Brimonidine Dorzolamide Tropicamide".split(" ").forEach(n=>MEDS.push([n,n.toLowerCase()]));
