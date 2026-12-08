# Copy Workbook — BME 5420 Focal Adhesion App

This workbook mirrors the live teaching copy in `content/focal-adhesion/components.json` and `content/focal-adhesion/quizzes.json` for all 10 focal adhesion proteins.

> **Question 1 Role Rubric (shown to students):**
> Every focal adhesion protein physically interacts and responds to signals. Pick **Structural** if it is primarily load-bearing, **Signaling** if it is not load-bearing, or **Both** if it is load-bearing *and* plays a dynamic regulatory or remodeling role.

---

## General Robot Greeting

### Opening Robot Speech Bubble (Bottom-Right Corner)

I need help building a focal adhesion! Move the components into their correct locations on the FA.

---

## Layer Hints (Shown When Hovering Layer Brackets)

### Integrin Signaling Layer — Summary
This layer has two corresponding components that work together to span the membrane. This area is active with growth factors and signaling proteins.

### Force Transduction Layer — Summary
This layer links the membrane-side attachment to the cytoskeleton, transmitting the cell's pull across the membrane to the matrix. Under tension, it can reinforce itself to sustain more force.

### Actin Regulatory Layer — Summary
This layer faces the cytoskeleton and organizes the actin filaments where they meet the focal adhesion, shaping and maintaining the connection over time.

---

## 1. α-integrin

### α-integrin — Parts List Clue
Transmembrane integrin subunit that pairs with β-integrin to anchor to the ECM.

### α-integrin — Wrong-Spot Hint
α-integrin spans the membrane on the left side of the integrin pair to bind fibronectin.

### α-integrin — Final Results Takeaway
α-integrin pairs with β-integrin across the plasma membrane to initiate focal adhesion anchorage, and its extracellular head domain determines specificity for particular ECM ligands such as fibronectin.

### α-integrin — Robot Quiz Greeting
α-integrin is anchored in the membrane! Let's test how it initiates matrix contact.

### α-integrin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is α-integrin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** α-integrin carries mechanical load across the plasma membrane by anchoring the adhesion to the extracellular matrix, without acting as a catalytic signaling enzyme or dynamic remodeler.
- **Wrong-Role Feedback:**
  - `signaling`: Although α-integrin sits in the Integrin Signaling Layer, it bears physical load to the ECM and lacks intrinsic kinase or enzymatic signaling activity.
  - `both`: α-integrin is load-bearing across the membrane, but it does not carry out a dynamic enzymatic or force-unfolding signaling role on its own.

### α-integrin — Question 2 (Function Multiple Choice)
- **Question Prompt:** A mutation alters the extracellular ligand-binding head of the α-integrin subunit while leaving heterodimer pairing and the β-integrin cytoplasmic tail intact. Which function is directly disrupted?
- **Option A (Correct):** Recognition and binding specificity for particular extracellular matrix (ECM) ligands
- **Option B:** Direct physical cross-linking of intracellular F-actin filaments at the membrane
  - *Wrong-Answer Feedback:* Neither integrin subunit binds F-actin directly—intracellular linker proteins like Talin and Vinculin bridge that mechanical gap.
- **Option C:** Direct recruitment of Talin's head domain to the integrin cytoplasmic tail
  - *Wrong-Answer Feedback:* Talin binds the cytoplasmic tail of the β-integrin subunit, which remains intact in this mutation.
- **Option D:** Intrinsic tyrosine kinase activity that phosphorylates Paxillin and p130Cas
  - *Wrong-Answer Feedback:* Integrins have no intrinsic kinase activity; cytoplasmic kinases such as FAK and Src handle tyrosine phosphorylation.
- **Correct Option (`a` / `b` / `c` / `d`):** a
- **Explanation (shown after answering correctly):** The α-integrin subunit's extracellular head domain is the primary determinant of which ECM ligands (such as fibronectin, collagen, or laminin) the α/β heterodimer recognizes and binds.

---

## 2. β-integrin

### β-integrin — Parts List Clue
Transmembrane integrin subunit whose intracellular tail links to force-transduction machinery.

### β-integrin — Wrong-Spot Hint
β-integrin spans the membrane on the right side of the integrin pair, directly beneath Talin.

### β-integrin — Final Results Takeaway
β-integrin pairs with α-integrin to form the transmembrane adhesion receptor, and its cytoplasmic tail binds Talin to activate the integrin and anchor the intracellular load path.

### β-integrin — Robot Quiz Greeting
β-integrin is locked in next to α-integrin! Let's check its intracellular handoff.

### β-integrin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is β-integrin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** β-integrin pairs with α-integrin as a load-bearing transmembrane anchor that physically couples the extracellular matrix to intracellular force-transduction linkers.
- **Wrong-Role Feedback:**
  - `signaling`: β-integrin sits in the Integrin Signaling Layer and recruits partners nearby, but it carries transmembrane mechanical load and lacks intrinsic enzymatic activity.
  - `both`: β-integrin is directly load-bearing across the membrane, but its primary job is static transmembrane anchorage rather than enzymatic signaling or dynamic remodeling.

### β-integrin — Question 2 (Function Multiple Choice)
- **Question Prompt:** A researcher truncates the cytoplasmic tail of β-integrin while leaving its extracellular matrix-binding domain intact. Which immediate step of focal adhesion assembly is directly lost?
- **Option A:** Direct docking of Src's SH2 domain onto β-integrin to phosphorylate p130Cas
  - *Wrong-Answer Feedback:* Src does not dock directly onto β-integrin; its SH2 domain binds autophosphorylated FAK (at Tyr397).
- **Option B:** Processive elongation of F-actin barbed ends right at the plasma membrane
  - *Wrong-Answer Feedback:* Actin filament elongation is driven by actin-regulatory proteins like VASP at the top of the focal adhesion, not by β-integrin.
- **Option C (Correct):** Direct recruitment of Talin to activate the integrin and initiate the mechanical link to F-actin
- **Option D:** Force-dependent recruitment of Zyxin directly onto the integrin transmembrane helix
  - *Wrong-Answer Feedback:* Zyxin localizes to mechanically strained actin filaments in the Actin Regulatory Layer rather than binding integrin transmembrane helices.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Talin's FERM head domain binds directly to the cytoplasmic tail of β-integrin, shifting the integrin into its high-affinity active state and establishing the primary physical bridge toward F-actin.

---

## 3. Paxillin

### Paxillin — Parts List Clue
Membrane-proximal signaling scaffold near the integrin cytoplasmic tail.

### Paxillin — Wrong-Spot Hint
Paxillin sits in the Integrin Signaling Layer along β-integrin's curved cytoplasmic tail, bridging β-integrin and FAK.

### Paxillin — Final Results Takeaway
Paxillin is a multidomain signaling scaffold phosphorylated by FAK–Src near the integrins, recruiting adaptors and regulatory proteins to coordinate focal adhesion assembly and turnover.

### Paxillin — Robot Quiz Greeting
Paxillin is docked near the integrins! Let's see how it coordinates local signaling.

### Paxillin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Paxillin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** Paxillin does not carry the primary mechanical load between integrins and F-actin; instead, it serves as a phosphorylation-regulated signaling scaffold that coordinates downstream pathways.
- **Wrong-Role Feedback:**
  - `structural`: Paxillin is a signaling scaffold, not a load-bearing mechanical bridge—Talin and Vinculin carry force from integrins to F-actin.
  - `both`: Even though Paxillin is called a scaffold, it organizes biochemical signaling complexes rather than bearing primary cytoskeletal load.

### Paxillin — Question 2 (Function Multiple Choice)
- **Question Prompt:** After integrin clustering, FAK and Src phosphorylate Paxillin at multiple tyrosine sites near the membrane. What is Paxillin's primary functional role in this complex?
- **Option A:** Catalyzing tyrosine phosphorylation of nearby mechanosensors such as p130Cas
  - *Wrong-Answer Feedback:* Paxillin has no kinase domain—it is a substrate phosphorylated by FAK and Src rather than a kinase itself.
- **Option B (Correct):** Acting as a multidomain signaling scaffold that recruits adaptors and regulators to coordinate adhesion dynamics
- **Option C:** Carrying the primary mechanical load directly between β-integrin and contractile F-actin bundles
  - *Wrong-Answer Feedback:* That physical force-bearing bridge is formed by Talin and reinforced by Vinculin in the Force Transduction Layer.
- **Option D:** Delivering actin monomers to barbed ends to elongate stress fibers at the adhesion tip
  - *Wrong-Answer Feedback:* Promoting barbed-end actin polymerization is VASP's job in the Actin Regulatory Layer, not Paxillin's.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** Paxillin contains multiple protein-interaction motifs (LD motifs and LIM domains) and phosphotyrosine sites that recruit adaptors, kinases, and Rho-family regulators downstream of integrins and growth factor receptors to control adhesion assembly and turnover.

---

## 4. FAK

### FAK — Parts List Clue
Cytoplasmic tyrosine kinase positioned next to Paxillin in the signaling layer.

### FAK — Wrong-Spot Hint
FAK docks in the Integrin Signaling Layer between Paxillin and Src, to the right of β-integrin.

### FAK — Final Results Takeaway
Focal Adhesion Kinase (FAK) autophosphorylates at Tyr397 upon integrin clustering and acts as both a tyrosine kinase and a scaffolding hub that recruits Src to drive downstream signaling.

### FAK — Robot Quiz Greeting
FAK is in position! Let's check how it launches the adhesion signaling cascade.

### FAK — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is FAK primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** FAK (Focal Adhesion Kinase) is a non-load-bearing cytoplasmic tyrosine kinase and signaling hub that initiates phosphorylation cascades at focal adhesions.
- **Wrong-Role Feedback:**
  - `structural`: FAK organizes signaling partners near the membrane, but it does not form a load-bearing mechanical bridge between integrins and actin.
  - `both`: FAK's scaffolding role recruits signaling kinases rather than bearing mechanical tension across the cytoskeleton, so it is classified as Signaling.

### FAK — Question 2 (Function Multiple Choice)
- **Question Prompt:** Integrin clustering brings Focal Adhesion Kinase (FAK) molecules together, triggering autophosphorylation at Tyr397. Why is this event a pivotal step in focal adhesion signaling?
- **Option A (Correct):** It creates a high-affinity SH2 docking site that recruits Src, forming an active kinase–scaffolding complex
- **Option B:** It directly unfolds Talin's helical rod domain so Vinculin can bind without actomyosin tension
  - *Wrong-Answer Feedback:* Talin's rod domain unfolds in response to physical pulling force across the adhesion, not phosphorylation by FAK.
- **Option C:** It physically cross-links neighboring β-integrin tails to transmit traction force to fibronectin
  - *Wrong-Answer Feedback:* FAK is an intracellular kinase and signaling hub—it does not physically cross-link integrins to carry traction force.
- **Option D:** It caps the barbed ends of F-actin filaments to halt stress-fiber growth during maturation
  - *Wrong-Answer Feedback:* FAK operates in the Integrin Signaling Layer near the membrane and does not cap F-actin barbed ends.
- **Correct Option (`a` / `b` / `c` / `d`):** a
- **Explanation (shown after answering correctly):** FAK performs two coupled signaling jobs: autophosphorylating at Tyr397 as a tyrosine kinase and acting as a scaffolding hub that recruits Src (via Src's SH2 domain) to phosphorylate downstream substrates such as Paxillin and p130Cas.

---

## 5. Src

### Src — Parts List Clue
Non-receptor tyrosine kinase that complexes with activated FAK.

### Src — Wrong-Spot Hint
Src docks directly onto FAK in the Integrin Signaling Layer, positioned to phosphorylate p130Cas and Paxillin.

### Src — Final Results Takeaway
Src (c-Src) binds FAK's autophosphorylated Tyr397 via its SH2 domain to form the active FAK–Src signaling complex, converting mechanical cues into biochemical phosphorylation of substrates such as p130Cas and Paxillin.

### Src — Robot Quiz Greeting
Src is docked on FAK! Let's test how to separate enzymatic signaling from load-bearing.

### Src — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Src primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** Src is a non-receptor tyrosine kinase recruited by activated FAK to phosphorylate focal adhesion adaptors and amplify biochemical signaling rather than carry mechanical load.
- **Wrong-Role Feedback:**
  - `structural`: Src is a catalytic tyrosine kinase—it transfers phosphate groups to substrates rather than acting as a load-bearing bridge.
  - `both`: Even though Src accumulates at high-tension adhesions, it does not bear cytoskeletal load; its role there is catalytic phosphorylation.

### Src — Question 2 (Function Multiple Choice)
- **Question Prompt:** Src is most abundant at focal adhesions experiencing high mechanical tension. A classmate argues, "That must mean Src is a structural protein helping carry the load." Which experimental result best refutes that claim?
- **Option A:** Src accumulates at the same mature focal adhesions as Vinculin
  - *Wrong-Answer Feedback:* Co-accumulating with a load-bearing protein like Vinculin only shows correlation—it does not distinguish load-bearing from enzymatic signaling.
- **Option B:** Src localizes to the same Integrin Signaling Layer as FAK and Paxillin
  - *Wrong-Answer Feedback:* Sharing a nanoscale layer tells you where Src sits, not whether its function is mechanical reinforcement versus catalytic phosphorylation.
- **Option C (Correct):** p130Cas stretches under tension whether or not Src is active, but is only phosphorylated when Src kinase activity is intact
- **Option D:** Src enters adhesions as tension rises and dissociates as tension falls
  - *Wrong-Answer Feedback:* Tension-dependent recruitment occurs for both structural reinforcers (like Vinculin) and signaling enzymes, so it cannot tell them apart.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Mechanical tension physically stretches p130Cas, whereas Src converts that mechanical unfolding into a biochemical signal via phosphorylation. Showing that stretching occurs without Src—while phosphorylation requires Src kinase activity—separates physical force transmission from Src's catalytic signaling role.

---

## 6. Talin

### Talin — Parts List Clue
Elongated mechanosensitive linker spanning from β-integrin toward F-actin.

### Talin — Wrong-Spot Hint
Talin spans the Force Transduction Layer directly above β-integrin, connecting the membrane to F-actin.

### Talin — Final Results Takeaway
Talin bridges the β-integrin cytoplasmic tail to F-actin, carrying mechanical load while dynamically activating integrins and unfolding its helical rod bundles under tension to expose cryptic Vinculin-binding sites.

### Talin — Robot Quiz Greeting
Talin now bridges the membrane toward actin! Let's see how it responds to pulling force.

### Talin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Talin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** Talin is directly load-bearing—forming the primary physical tether between β-integrin and F-actin—while also playing a dynamic mechanosensitive role by activating integrins and unfolding its rod bundles under tension to trigger reinforcement.
- **Wrong-Role Feedback:**
  - `structural`: Talin definitely carries mechanical load between β-integrin and F-actin, but it isn't just a passive strut—it also dynamically activates integrins and unfolds under tension to trigger reinforcement.
  - `signaling`: Talin has dynamic mechanosensitive behavior, yet it is also the primary load-bearing physical tether transmitting force from β-integrin to F-actin.

### Talin — Question 2 (Function Multiple Choice)
- **Question Prompt:** As actomyosin contractility pulls on F-actin connected to an engaged focal adhesion, tension increases across Talin. What happens to Talin's rod domain under this rising load?
- **Option A:** Its folded helical bundles lock tighter under pull, blocking additional linker proteins from attaching
  - *Wrong-Answer Feedback:* Under tension, Talin's helical bundles open up rather than locking shut—enabling adhesion reinforcement instead of blocking it.
- **Option B (Correct):** Its folded rod bundles unfold sequentially, exposing cryptic binding sites that recruit Vinculin to reinforce the link
- **Option C:** Its actin-binding domain detaches from F-actin so FAK and Src can directly carry the mechanical tension
  - *Wrong-Answer Feedback:* FAK and Src are signaling kinases, not load-bearing linkers; Talin stays engaged and unfolds to strengthen—not drop—the connection.
- **Option D:** Its FERM head domain phosphorylates β-integrin to release the cell from the extracellular matrix
  - *Wrong-Answer Feedback:* Talin has no kinase activity, and its head domain activates and stabilizes β-integrin binding rather than phosphorylating it.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** Talin's rod consists of folded α-helical bundles that behave like molecular springs. Increasing mechanical tension unfolds these domains, exposing cryptic Vinculin-binding sites (VBS) so Vinculin can dock and strengthen the integrin–actin clutch.

---

## 7. Vinculin

### Vinculin — Parts List Clue
Tension-recruited reinforcement linker adjacent to Talin and F-actin.

### Vinculin — Wrong-Spot Hint
Vinculin sits in the Force Transduction Layer beside Talin's rod, ready to reinforce the link to F-actin under tension.

### Vinculin — Final Results Takeaway
Vinculin binds force-exposed cryptic sites on unfolded Talin and engages F-actin simultaneously, adding a parallel mechanical bridge that reinforces the focal adhesion under load.

### Vinculin — Robot Quiz Greeting
Vinculin is ready to reinforce the clutch! Let's check how it strengthens the adhesion.

### Vinculin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Vinculin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** Vinculin is a load-bearing mechanical reinforcer that adds a parallel physical bridge between unfolded Talin and F-actin to stabilize the focal adhesion under tension.
- **Wrong-Role Feedback:**
  - `signaling`: Vinculin has no enzymatic kinase activity—its core role is physically reinforcing the load-bearing clutch between Talin and F-actin.
  - `both`: While Vinculin is recruited in response to tension, its functional output at the focal adhesion is load-bearing structural reinforcement rather than biochemical signaling or filament remodeling.

### Vinculin — Question 2 (Function Multiple Choice)
- **Question Prompt:** Vinculin is sparse at low-tension adhesions but rapidly accumulates once actomyosin pulling stretches Talin. How does Vinculin strengthen the focal adhesion after docking?
- **Option A:** It phosphorylates Talin and p130Cas to amplify downstream biochemical signaling cascades
  - *Wrong-Answer Feedback:* Vinculin is not a kinase—tyrosine phosphorylation of substrates like p130Cas is performed by the FAK–Src complex.
- **Option B:** It caps F-actin barbed ends in the Actin Regulatory Layer to stop filament elongation under load
  - *Wrong-Answer Feedback:* Vinculin reinforces the Talin–actin mechanical clutch rather than acting as a barbed-end capping protein.
- **Option C:** It severs stressed F-actin filaments into short fragments to relieve excess mechanical load
  - *Wrong-Answer Feedback:* Vinculin stabilizes and reinforces loaded actin connections rather than severing filaments.
- **Option D (Correct):** It binds force-exposed cryptic sites on Talin's unfolded rod while also engaging F-actin, adding a parallel mechanical bridge
- **Correct Option (`a` / `b` / `c` / `d`):** d
- **Explanation (shown after answering correctly):** Mechanical unfolding of Talin exposes cryptic Vinculin-binding sites (VBS) along Talin's rod. Vinculin docks onto these exposed helices with its head domain and binds F-actin with its tail, creating a reinforced parallel load path that stabilizes the adhesion under tension.

---

## 8. p130Cas

### p130Cas — Parts List Clue
Mechanosensitive signaling adaptor positioned near the FAK–Src complex.

### p130Cas — Wrong-Spot Hint
p130Cas sits in the right side of the Force Transduction Layer, above Src so it can be phosphorylated when stretched.

### p130Cas — Final Results Takeaway
p130Cas is a mechanosensitive signaling adaptor whose accordion-like substrate domain unfolds under mechanical stretch, exposing buried tyrosine residues for phosphorylation by Src-family kinases.

### p130Cas — Robot Quiz Greeting
p130Cas is in the Force Transduction Layer! Let's check how it turns stretch into a signal.

### p130Cas — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is p130Cas primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** p130Cas is a mechanosensitive signaling adaptor rather than a primary load-bearing bridge—it uses physical extension to trigger tyrosine phosphorylation and downstream signaling.
- **Wrong-Role Feedback:**
  - `structural`: Although p130Cas sits in the Force Transduction Layer and stretches physically, it does not carry the main mechanical load between integrins and F-actin.
  - `both`: p130Cas experiences stretch purely as a sensor switch to launch biochemical phosphorylation rather than bearing structural load across the cytoskeleton.

### p130Cas — Question 2 (Function Multiple Choice)
- **Question Prompt:** Cells express a mutant p130Cas whose central substrate domain cannot unfold under tension, while Talin and Vinculin behave normally. What is the most direct consequence when the cell pulls on a stiff matrix?
- **Option A:** FAK cannot autophosphorylate at Tyr397 because p130Cas serves as the upstream kinase for FAK
  - *Wrong-Answer Feedback:* FAK autophosphorylates upon integrin clustering; p130Cas is a downstream adaptor substrate, not a kinase.
- **Option B (Correct):** Src cannot access p130Cas's buried tyrosine sites, blunting phosphorylation and downstream adaptor recruitment (such as Crk)
- **Option C:** Vinculin cannot dock onto Talin because p130Cas is required to unfold Talin's helical rod
  - *Wrong-Answer Feedback:* Talin unfolds directly from actomyosin tension transmitted across the integrin–actin bridge—independent of p130Cas.
- **Option D:** F-actin stress fibers fail to elongate because p130Cas directly polymerizes actin monomers
  - *Wrong-Answer Feedback:* Actin filament elongation is promoted by VASP in the Actin Regulatory Layer, whereas p130Cas converts stretch into phosphotyrosine signaling.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** p130Cas functions as an accordion-like mechanosensor: physical stretch extends its central substrate domain, exposing previously buried tyrosine residues for phosphorylation by Src-family kinases, which then recruit downstream adaptors like Crk.

---

## 9. Zyxin

### Zyxin — Parts List Clue
Strain-responsive actin-regulatory protein localized along stress fibers.

### Zyxin — Wrong-Spot Hint
Zyxin sits in the Actin Regulatory Layer along the left side of the F-actin bundle, where it coordinates stress-fiber repair.

### Zyxin — Final Results Takeaway
Zyxin is a mechanosensitive scaffolding and signaling protein recruited to strained actin filaments, where it recruits partners such as VASP and α-actinin to repair and remodel the cytoskeleton.

### Zyxin — Robot Quiz Greeting
Zyxin is perched by the actin stress fiber! Let's check how it responds to filament strain.

### Zyxin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Zyxin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** Zyxin both engages mechanically stressed actin filaments to scaffold local structural repair and dynamically transduces mechanical stress signals to coordinate cytoskeletal remodeling.
- **Wrong-Role Feedback:**
  - `structural`: Zyxin helps stabilize strained actin architecture, but it also plays a dynamic mechanosensitive signaling role that orchestrates remodeling responses.
  - `signaling`: Zyxin does transduce mechanical stress signals, yet it also directly localizes to strained actin stress fibers to scaffold physical filament repair.

### Zyxin — Question 2 (Function Multiple Choice)
- **Question Prompt:** During cyclic stretch or localized stress-fiber strain, Zyxin rapidly accumulates along stressed regions of actin filaments near focal adhesions. What is Zyxin's primary role once recruited there?
- **Option A:** Unfolding Talin's helical rod bundles to expose cryptic Vinculin-binding sites
  - *Wrong-Answer Feedback:* Mechanical pulling force across Talin—not Zyxin—unfolds Talin's rod in the Force Transduction Layer.
- **Option B:** Catalyzing tyrosine phosphorylation of Paxillin and activating FAK near the membrane
  - *Wrong-Answer Feedback:* Zyxin has no kinase domain; phosphorylation of Paxillin and FAK activation occur in the Integrin Signaling Layer via FAK–Src.
- **Option C (Correct):** Recruiting actin-regulatory partners (such as VASP and α-actinin) to repair and reinforce strained actin filaments
- **Option D:** Severing strained stress fibers into short fragments so the focal adhesion rapidly disassembles
  - *Wrong-Answer Feedback:* Zyxin promotes stabilization and repair of strained actin fibers rather than severing them for disassembly.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Zyxin senses mechanically strained actin filaments via its LIM domains and recruits repair and remodeling partners—including Ena/VASP proteins and α-actinin—to reinforce stressed fibers and maintain cytoskeletal integrity.

---

## 10. VASP

### VASP — Parts List Clue
Actin-regulatory protein positioned near Zyxin at F-actin filament ends.

### VASP — Wrong-Spot Hint
VASP sits in the Actin Regulatory Layer right beside F-actin and Zyxin to guide filament growth.

### VASP — Final Results Takeaway
VASP (vasodilator-stimulated phosphoprotein) binds growing F-actin barbed ends to deliver actin monomers and antagonize capping proteins, supporting cytoskeletal remodeling and adhesion stability.

### VASP — Robot Quiz Greeting
VASP is up in the Actin Regulatory Layer! Let's check how it shapes F-actin.

### VASP — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is VASP primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** VASP physically engages load-bearing actin filament tips to build and sustain stress-fiber architecture while dynamically responding to Zyxin recruitment and kinase signaling to remodel actin growth.
- **Wrong-Role Feedback:**
  - `structural`: VASP physically supports actin filament architecture under load, and it also operates dynamically within phosphoregulated signaling complexes to tune remodeling.
  - `signaling`: VASP is regulated by signaling complexes, but it also directly binds and elongates the load-bearing F-actin cytoskeleton at focal adhesion tips.

### VASP — Question 2 (Function Multiple Choice)
- **Question Prompt:** VASP localizes to the Actin Regulatory Layer at focal adhesion tips, often recruited by Zyxin. How does VASP directly regulate F-actin architecture at these sites?
- **Option A:** It links β-integrin cytoplasmic tails directly to Talin so tension can activate integrins
  - *Wrong-Answer Feedback:* Talin binds β-integrin directly without VASP; VASP acts up in the Actin Regulatory Layer rather than at the membrane.
- **Option B:** It severs existing actin filaments into shorter fragments to speed up adhesion turnover
  - *Wrong-Answer Feedback:* Rather than severing filaments, VASP helps build and lengthen F-actin at growing barbed ends.
- **Option C:** It phosphorylates myosin light chain to directly generate contractile pulling force
  - *Wrong-Answer Feedback:* VASP is a phosphoprotein substrate, not a kinase—myosin contractility is regulated by pathways such as ROCK and MLCK.
- **Option D (Correct):** It promotes actin filament elongation by delivering monomers to barbed ends and antagonizing capping proteins
- **Correct Option (`a` / `b` / `c` / `d`):** d
- **Explanation (shown after answering correctly):** VASP (vasodilator-stimulated phosphoprotein) binds the barbed ends of F-actin, recruiting profilin–actin monomers to accelerate elongation while competing against capping proteins that would otherwise arrest filament growth.
