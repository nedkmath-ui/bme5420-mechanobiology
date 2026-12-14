# Copy Workbook — BME 5420 Focal Adhesion App

This workbook mirrors the live teaching copy in `content/focal-adhesion/components.json` and `content/focal-adhesion/quizzes.json` for all 10 focal adhesion proteins. All robot greetings, tray clues, placement hints, and wrong-answer feedback are written to be **order-independent** (never assuming neighboring pieces are already placed) and **leak-free** (never spoiling Question 1, Question 2, or other proteins' quizzes).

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
Transmembrane integrin subunit spanning the cell membrane.

### α-integrin — Wrong-Spot Hint
α-integrin spans the plasma membrane on the left side of the transmembrane receptor pair.

### α-integrin — Final Results Takeaway
α-integrin pairs with β-integrin across the plasma membrane to initiate focal adhesion anchorage, and its extracellular head domain determines specificity for particular ECM ligands such as fibronectin.

### α-integrin — Robot Quiz Greeting
α-integrin is in place! Ready for a quick two-question check?

### α-integrin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is α-integrin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** α-integrin is primarily load-bearing across the plasma membrane, anchoring the adhesion without acting as a dynamic signaling enzyme or cytoskeletal remodeler.
- **Wrong-Role Feedback:**
  - `signaling`: Although α-integrin sits near signaling proteins, it primarily carries physical load across the plasma membrane rather than acting as a non-load-bearing signaling component.
  - `both`: α-integrin is load-bearing across the membrane, but it does not carry out a dynamic enzymatic or remodeling role on its own.

### α-integrin — Question 2 (Function Multiple Choice)
- **Question Prompt:** A mutation alters the extracellular ligand-binding head of the α-integrin subunit while leaving heterodimer pairing and the β-integrin cytoplasmic tail intact. Which function is directly disrupted?
- **Option A (Correct):** Recognition and binding specificity for particular extracellular matrix (ECM) ligands
- **Option B:** Direct physical cross-linking of intracellular F-actin filaments at the membrane
  - *Wrong-Answer Feedback:* Neither integrin subunit binds F-actin directly—intracellular linker proteins bridge that mechanical gap.
- **Option C:** Direct recruitment of Talin's head domain to the integrin cytoplasmic tail
  - *Wrong-Answer Feedback:* Intracellular force-transduction recruitment occurs on the β-integrin cytoplasmic tail, which remains intact in this mutation.
- **Option D:** Intrinsic tyrosine kinase activity that phosphorylates Paxillin and p130Cas
  - *Wrong-Answer Feedback:* Integrins have no intrinsic kinase domain; separate cytoplasmic enzymes handle tyrosine phosphorylation.
- **Correct Option (`a` / `b` / `c` / `d`):** a
- **Explanation (shown after answering correctly):** The α-integrin subunit's extracellular head domain is the primary determinant of which ECM ligands (such as fibronectin, collagen, or laminin) the α/β heterodimer recognizes and binds.

---

## 2. β-integrin

### β-integrin — Parts List Clue
Transmembrane integrin subunit with an extended intracellular tail.

### β-integrin — Wrong-Spot Hint
β-integrin spans the plasma membrane on the right side of the transmembrane receptor pair.

### β-integrin — Final Results Takeaway
β-integrin pairs with α-integrin to form the transmembrane adhesion receptor, and its cytoplasmic tail binds Talin to activate the integrin and anchor the intracellular load path.

### β-integrin — Robot Quiz Greeting
β-integrin is in place! Let's run a quick two-question check.

### β-integrin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is β-integrin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** β-integrin serves as a load-bearing transmembrane anchor that physically couples the outside of the cell to intracellular force-transduction linkers.
- **Wrong-Role Feedback:**
  - `signaling`: β-integrin sits near signaling partners, but it carries transmembrane mechanical load and lacks intrinsic enzymatic activity.
  - `both`: β-integrin is directly load-bearing across the membrane, but its primary job is transmembrane anchorage rather than enzymatic signaling or dynamic remodeling.

### β-integrin — Question 2 (Function Multiple Choice)
- **Question Prompt:** A researcher truncates the cytoplasmic tail of β-integrin while leaving its extracellular matrix-binding domain intact. Which immediate step of focal adhesion assembly is directly lost?
- **Option A:** Direct docking of Src's SH2 domain onto β-integrin to phosphorylate p130Cas
  - *Wrong-Answer Feedback:* Src does not dock directly onto β-integrin's cytoplasmic tail; it is recruited elsewhere in the signaling complex.
- **Option B:** Processive elongation of F-actin barbed ends right at the plasma membrane
  - *Wrong-Answer Feedback:* Actin filament elongation is handled in the upper actin-facing layer of the focal adhesion, not directly by β-integrin at the membrane.
- **Option C (Correct):** Direct recruitment of Talin to activate the integrin and initiate the mechanical link to F-actin
- **Option D:** Force-dependent recruitment of Zyxin directly onto the integrin transmembrane helix
  - *Wrong-Answer Feedback:* Zyxin acts near the upper cytoskeletal filaments rather than docking onto integrin transmembrane helices.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Talin's FERM head domain binds directly to the cytoplasmic tail of β-integrin, shifting the integrin into its high-affinity active state and establishing the primary physical bridge toward F-actin.

---

## 3. Paxillin

### Paxillin — Parts List Clue
Membrane-proximal adaptor located near the inner face of the membrane.

### Paxillin — Wrong-Spot Hint
Paxillin sits in the lower intracellular layer, tucked just to the right of the transmembrane receptors.

### Paxillin — Final Results Takeaway
Paxillin is a multidomain signaling scaffold phosphorylated by FAK–Src near the integrins, recruiting adaptors and regulatory proteins to coordinate focal adhesion assembly and turnover.

### Paxillin — Robot Quiz Greeting
Paxillin is locked in! Time for a quick check on its role and function.

### Paxillin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Paxillin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** Paxillin does not carry the primary mechanical load across the adhesion; instead, it operates in the biochemical signaling network near the membrane.
- **Wrong-Role Feedback:**
  - `structural`: Paxillin does not form a primary load-bearing mechanical bridge across the focal adhesion—its main role is biochemical coordination.
  - `both`: Paxillin interacts physically with nearby proteins, but it does not bear primary cytoskeletal tension like load-bearing linkers do.

### Paxillin — Question 2 (Function Multiple Choice)
- **Question Prompt:** After integrin clustering, cytoplasmic kinases phosphorylate Paxillin at multiple tyrosine sites near the membrane. What is Paxillin's primary functional role in this complex?
- **Option A:** Catalyzing tyrosine phosphorylation of nearby mechanosensors such as p130Cas
  - *Wrong-Answer Feedback:* Paxillin has no kinase domain—it is a phosphorylation substrate rather than an active kinase itself.
- **Option B (Correct):** Acting as a multidomain signaling scaffold that recruits adaptors and regulators to coordinate adhesion dynamics
- **Option C:** Carrying the primary mechanical load directly between β-integrin and contractile F-actin bundles
  - *Wrong-Answer Feedback:* The primary force-bearing bridge to F-actin is formed by dedicated linker proteins in the middle layer, not by Paxillin.
- **Option D:** Delivering actin monomers to barbed ends to elongate stress fibers at the adhesion tip
  - *Wrong-Answer Feedback:* Barbed-end actin monomer addition occurs in the upper actin-facing layer, not via Paxillin near the membrane.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** Paxillin contains multiple protein-interaction motifs (LD motifs and LIM domains) and phosphotyrosine sites that recruit adaptors, kinases, and Rho-family regulators downstream of integrins and growth factor receptors to control adhesion assembly and turnover.

---

## 4. FAK

### FAK — Parts List Clue
Cytoplasmic focal adhesion protein positioned near the inner membrane face.

### FAK — Wrong-Spot Hint
FAK sits in the lower intracellular layer near the membrane, toward the middle-right of the adhesion.

### FAK — Final Results Takeaway
Focal Adhesion Kinase (FAK) autophosphorylates at Tyr397 upon integrin clustering and acts as both a tyrosine kinase and a scaffolding hub that recruits Src to drive downstream signaling.

### FAK — Robot Quiz Greeting
FAK is in place! Let's run a quick two-question check.

### FAK — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is FAK primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** FAK does not carry mechanical load between the membrane and cytoskeleton; instead, it initiates intracellular biochemical signaling cascades.
- **Wrong-Role Feedback:**
  - `structural`: FAK organizes nearby partners near the membrane, but it does not form a load-bearing mechanical bridge between integrins and actin.
  - `both`: FAK organizes local biochemical pathways rather than bearing mechanical tension across the cytoskeleton, so it is classified as Signaling.

### FAK — Question 2 (Function Multiple Choice)
- **Question Prompt:** Integrin clustering brings Focal Adhesion Kinase (FAK) molecules together, triggering autophosphorylation at Tyr397. Why is this event a pivotal step in focal adhesion signaling?
- **Option A (Correct):** It creates a high-affinity SH2 docking site that recruits Src, forming an active kinase–scaffolding complex
- **Option B:** It directly unfolds Talin's helical rod domain so Vinculin can bind without actomyosin tension
  - *Wrong-Answer Feedback:* Talin's conformational change is driven mechanically by tension across the adhesion, not enzymatically by FAK.
- **Option C:** It physically cross-links neighboring β-integrin tails to transmit traction force to fibronectin
  - *Wrong-Answer Feedback:* FAK is an intracellular signaling protein—it does not physically cross-link integrins to carry traction force.
- **Option D:** It caps the barbed ends of F-actin filaments to halt stress-fiber growth during maturation
  - *Wrong-Answer Feedback:* FAK operates near the inner membrane face and does not cap F-actin barbed ends.
- **Correct Option (`a` / `b` / `c` / `d`):** a
- **Explanation (shown after answering correctly):** FAK performs two coupled signaling jobs: autophosphorylating at Tyr397 as a tyrosine kinase and acting as a scaffolding hub that recruits Src (via Src's SH2 domain) to phosphorylate downstream substrates such as Paxillin and p130Cas.

---

## 5. Src

### Src — Parts List Clue
Cytoplasmic focal adhesion protein found on the right side near the membrane.

### Src — Wrong-Spot Hint
Src sits on the far right of the lower intracellular layer near the plasma membrane.

### Src — Final Results Takeaway
Src (c-Src) binds FAK's autophosphorylated Tyr397 via its SH2 domain to form the active FAK–Src signaling complex, converting mechanical cues into biochemical phosphorylation of substrates such as p130Cas and Paxillin.

### Src — Robot Quiz Greeting
Src is locked in! Ready for two quick questions?

### Src — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Src primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** Src is not a load-bearing structural link—it operates strictly within the biochemical signaling network of the focal adhesion.
- **Wrong-Role Feedback:**
  - `structural`: Src does not form a physical load-bearing bridge across the adhesion—its function is biochemical signaling.
  - `both`: Even though Src is present at high-tension adhesions, it does not carry cytoskeletal load; its role is purely biochemical signaling.

### Src — Question 2 (Function Multiple Choice)
- **Question Prompt:** Src is most abundant at focal adhesions experiencing high mechanical tension. A classmate argues, "That must mean Src is a structural protein helping carry the load." Which experimental result best refutes that claim?
- **Option A:** Src accumulates at the same mature focal adhesions as Vinculin
  - *Wrong-Answer Feedback:* Co-accumulating with another focal adhesion protein only shows correlation—it does not distinguish load-bearing from enzymatic signaling.
- **Option B:** Src localizes to the same Integrin Signaling Layer as FAK and Paxillin
  - *Wrong-Answer Feedback:* Sharing a nanoscale layer tells you where Src sits, not whether its function is mechanical reinforcement versus catalytic activity.
- **Option C (Correct):** p130Cas stretches under tension whether or not Src is active, but is only phosphorylated when Src kinase activity is intact
- **Option D:** Src enters adhesions as tension rises and dissociates as tension falls
  - *Wrong-Answer Feedback:* Tension-dependent recruitment can happen for both load-bearing proteins and signaling enzymes, so it cannot tell them apart.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Mechanical tension physically stretches p130Cas, whereas Src converts that mechanical unfolding into a biochemical signal via phosphorylation. Showing that stretching occurs without Src—while phosphorylation requires Src kinase activity—separates physical force transmission from Src's catalytic signaling role.

---

## 6. Talin

### Talin — Parts List Clue
Large, elongated intracellular protein spanning the middle of the adhesion.

### Talin — Wrong-Spot Hint
Talin spans vertically across the middle layer, reaching from the inner membrane region up toward the actin filaments.

### Talin — Final Results Takeaway
Talin bridges the β-integrin cytoplasmic tail to F-actin, carrying mechanical load while dynamically activating integrins and unfolding its helical rod bundles under tension to expose cryptic Vinculin-binding sites.

### Talin — Robot Quiz Greeting
Talin is in place! Ready for a quick check on its role and behavior?

### Talin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Talin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** Talin is directly load-bearing across the adhesion while also playing a dynamic, force-responsive regulatory role that helps drive adhesion assembly and reinforcement.
- **Wrong-Role Feedback:**
  - `structural`: Talin definitely carries mechanical load, but it isn't just a passive strut—it also plays a dynamic, force-responsive regulatory role.
  - `signaling`: Talin has dynamic mechanosensitive behavior, yet it also carries primary physical load across the adhesion.

### Talin — Question 2 (Function Multiple Choice)
- **Question Prompt:** As actomyosin contractility pulls on F-actin connected to an engaged focal adhesion, tension increases across Talin. What happens to Talin's rod domain under this rising load?
- **Option A:** Its folded helical bundles lock tighter under pull, blocking additional linker proteins from attaching
  - *Wrong-Answer Feedback:* Under tension, Talin's helical bundles open up rather than locking shut—enabling adhesion reinforcement instead of blocking it.
- **Option B (Correct):** Its folded rod bundles unfold sequentially, exposing cryptic binding sites that recruit Vinculin to reinforce the link
- **Option C:** Its actin-binding domain detaches from F-actin so FAK and Src can directly carry the mechanical tension
  - *Wrong-Answer Feedback:* Talin stays engaged under rising load to strengthen—not abandon—the mechanical connection across the adhesion.
- **Option D:** Its FERM head domain phosphorylates β-integrin to release the cell from the extracellular matrix
  - *Wrong-Answer Feedback:* Talin has no kinase activity, and its head domain activates and stabilizes adhesion rather than releasing the cell.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** Talin's rod consists of folded α-helical bundles that behave like molecular springs. Increasing mechanical tension unfolds these domains, exposing cryptic Vinculin-binding sites (VBS) so Vinculin can dock and strengthen the integrin–actin clutch.

---

## 7. Vinculin

### Vinculin — Parts List Clue
Elongated intracellular protein located in the middle layer of the adhesion.

### Vinculin — Wrong-Spot Hint
Vinculin sits in the middle layer of the focal adhesion, just to the right of the tall central vertical slot.

### Vinculin — Final Results Takeaway
Vinculin binds force-exposed cryptic sites on unfolded Talin and engages F-actin simultaneously, adding a parallel mechanical bridge that reinforces the focal adhesion under load.

### Vinculin — Robot Quiz Greeting
Vinculin is locked in! Let's run a quick two-question check.

### Vinculin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Vinculin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** structural
- **Explanation (shown after answering correctly):** Vinculin is primarily load-bearing: once recruited under tension, its core output is mechanical reinforcement rather than enzymatic signaling or filament remodeling.
- **Wrong-Role Feedback:**
  - `signaling`: Vinculin is not a signaling enzyme—its primary output at the focal adhesion is bearing mechanical load.
  - `both`: Although tension triggers Vinculin's recruitment, its functional output at the adhesion is physical load-bearing rather than biochemical signaling or filament remodeling.

### Vinculin — Question 2 (Function Multiple Choice)
- **Question Prompt:** Vinculin is sparse at low-tension adhesions but rapidly accumulates once actomyosin pulling increases tension across the focal adhesion. How does Vinculin strengthen the adhesion after docking?
- **Option A:** It phosphorylates Talin and p130Cas to amplify downstream biochemical signaling cascades
  - *Wrong-Answer Feedback:* Vinculin has no kinase domain and does not catalyze tyrosine phosphorylation of focal adhesion proteins.
- **Option B:** It caps F-actin barbed ends in the Actin Regulatory Layer to stop filament elongation under load
  - *Wrong-Answer Feedback:* Vinculin reinforces the mechanical clutch in the middle layer rather than acting as a barbed-end capping protein.
- **Option C:** It severs stressed F-actin filaments into short fragments to relieve excess mechanical load
  - *Wrong-Answer Feedback:* Vinculin stabilizes and reinforces loaded connections rather than severing actin filaments.
- **Option D (Correct):** It binds force-exposed cryptic sites on Talin's unfolded rod while also engaging F-actin, adding a parallel mechanical bridge
- **Correct Option (`a` / `b` / `c` / `d`):** d
- **Explanation (shown after answering correctly):** Mechanical unfolding of Talin exposes cryptic Vinculin-binding sites (VBS) along Talin's rod. Vinculin docks onto these exposed helices with its head domain and binds F-actin with its tail, creating a reinforced parallel load path that stabilizes the adhesion under tension.

---

## 8. p130Cas

### p130Cas — Parts List Clue
Compact intracellular protein located on the right side of the middle layer.

### p130Cas — Wrong-Spot Hint
p130Cas sits on the far right of the middle layer, above the lower membrane-proximal slots.

### p130Cas — Final Results Takeaway
p130Cas is a mechanosensitive signaling adaptor whose accordion-like substrate domain unfolds under mechanical stretch, exposing buried tyrosine residues for phosphorylation by Src-family kinases.

### p130Cas — Robot Quiz Greeting
p130Cas is in place! Ready for a quick two-question check?

### p130Cas — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is p130Cas primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** signaling
- **Explanation (shown after answering correctly):** p130Cas does not carry the primary structural load across the focal adhesion; instead, it functions as a mechanosensitive signaling protein.
- **Wrong-Role Feedback:**
  - `structural`: Even though p130Cas sits in the Force Transduction Layer, it does not carry the main mechanical load across the adhesion.
  - `both`: p130Cas responds to mechanical stretch solely to drive biochemical signaling rather than carrying primary structural load.

### p130Cas — Question 2 (Function Multiple Choice)
- **Question Prompt:** Cells express a mutant p130Cas whose central substrate domain cannot unfold under tension, while Talin and Vinculin behave normally. What is the most direct consequence when the cell pulls on a stiff matrix?
- **Option A:** FAK cannot autophosphorylate at Tyr397 because p130Cas serves as the upstream kinase for FAK
  - *Wrong-Answer Feedback:* p130Cas is a downstream substrate rather than an upstream kinase, so mutating it does not prevent FAK from activating.
- **Option B (Correct):** Src cannot access p130Cas's buried tyrosine sites, blunting phosphorylation and downstream adaptor recruitment (such as Crk)
- **Option C:** Vinculin cannot dock onto Talin because p130Cas is required to unfold Talin's helical rod
  - *Wrong-Answer Feedback:* Talin responds directly to mechanical load across the adhesion without requiring p130Cas.
- **Option D:** F-actin stress fibers fail to elongate because p130Cas directly polymerizes actin monomers
  - *Wrong-Answer Feedback:* Actin monomer addition is handled by upper-layer actin regulators; p130Cas does not polymerize actin.
- **Correct Option (`a` / `b` / `c` / `d`):** b
- **Explanation (shown after answering correctly):** p130Cas functions as an accordion-like mechanosensor: physical stretch extends its central substrate domain, exposing previously buried tyrosine residues for phosphorylation by Src-family kinases, which then recruit downstream adaptors like Crk.

---

## 9. Zyxin

### Zyxin — Parts List Clue
Upper-layer focal adhesion protein associated with cytoskeletal filaments.

### Zyxin — Wrong-Spot Hint
Zyxin sits near the top of the diagram along the left side of the actin filament bundle.

### Zyxin — Final Results Takeaway
Zyxin is a mechanosensitive scaffolding and signaling protein recruited to strained actin filaments, where it recruits partners such as VASP and α-actinin to repair and remodel the cytoskeleton.

### Zyxin — Robot Quiz Greeting
Zyxin is locked in! Let's run a quick two-question check.

### Zyxin — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is Zyxin primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** Zyxin directly engages load-bearing cytoskeletal elements while also playing a dynamic mechanosensitive signaling and remodeling role.
- **Wrong-Role Feedback:**
  - `structural`: Zyxin engages stressed cytoskeletal structure, but it also plays a dynamic mechanosensitive signaling role—so it spans both.
  - `signaling`: Zyxin does transduce mechanical stress signals, yet it also directly engages and supports strained cytoskeletal architecture—so it spans both.

### Zyxin — Question 2 (Function Multiple Choice)
- **Question Prompt:** During cyclic stretch or localized stress-fiber strain, Zyxin rapidly accumulates along stressed regions of actin filaments near focal adhesions. What is Zyxin's primary role once recruited there?
- **Option A:** Unfolding Talin's helical rod bundles to expose cryptic Vinculin-binding sites
  - *Wrong-Answer Feedback:* Zyxin does not act on Talin's rod domain; it functions up along the actin cytoskeleton.
- **Option B:** Catalyzing tyrosine phosphorylation of Paxillin and activating FAK near the membrane
  - *Wrong-Answer Feedback:* Zyxin has no kinase domain and does not phosphorylate membrane-proximal signaling proteins.
- **Option C (Correct):** Recruiting actin-regulatory partners (such as VASP and α-actinin) to repair and reinforce strained actin filaments
- **Option D:** Severing strained stress fibers into short fragments so the focal adhesion rapidly disassembles
  - *Wrong-Answer Feedback:* Zyxin promotes stabilization and repair of strained actin fibers rather than severing them for disassembly.
- **Correct Option (`a` / `b` / `c` / `d`):** c
- **Explanation (shown after answering correctly):** Zyxin senses mechanically strained actin filaments via its LIM domains and recruits repair and remodeling partners—including Ena/VASP proteins and α-actinin—to reinforce stressed fibers and maintain cytoskeletal integrity.

---

## 10. VASP

### VASP — Parts List Clue
Upper-layer focal adhesion protein located near the actin filament bundle.

### VASP — Wrong-Spot Hint
VASP sits near the top of the diagram along the right side of the actin filament bundle.

### VASP — Final Results Takeaway
VASP (vasodilator-stimulated phosphoprotein) binds growing F-actin barbed ends to deliver actin monomers and antagonize capping proteins, supporting cytoskeletal remodeling and adhesion stability.

### VASP — Robot Quiz Greeting
VASP is in place! Ready for two quick questions?

### VASP — Question 1 (Role: Structural vs. Signaling)
- **Question Prompt:** Is VASP primarily Structural, Signaling, or Both?
- **Correct Role (`structural` / `signaling` / `both`):** both
- **Explanation (shown after answering correctly):** VASP directly engages the load-bearing cytoskeleton while dynamically regulating filament remodeling in response to cellular signals.
- **Wrong-Role Feedback:**
  - `structural`: VASP physically engages cytoskeletal structure under load, and it also operates dynamically within regulated signaling pathways—so it spans both.
  - `signaling`: VASP is dynamically regulated by signaling pathways, yet it also directly engages and maintains the load-bearing cytoskeleton—so it spans both.

### VASP — Question 2 (Function Multiple Choice)
- **Question Prompt:** VASP localizes to the Actin Regulatory Layer at focal adhesion tips where stress fibers terminate. How does VASP directly regulate F-actin architecture at these sites?
- **Option A:** It links β-integrin cytoplasmic tails directly to Talin so tension can activate integrins
  - *Wrong-Answer Feedback:* VASP operates up in the actin-facing layer rather than mediating transmembrane receptor linkage at the membrane.
- **Option B:** It severs existing actin filaments into shorter fragments to speed up adhesion turnover
  - *Wrong-Answer Feedback:* Rather than severing filaments, VASP helps build and lengthen F-actin at growing barbed ends.
- **Option C:** It phosphorylates myosin light chain to directly generate contractile pulling force
  - *Wrong-Answer Feedback:* VASP is a phosphoprotein substrate, not a kinase—myosin contractility is regulated by pathways such as ROCK and MLCK.
- **Option D (Correct):** It promotes actin filament elongation by delivering monomers to barbed ends and antagonizing capping proteins
- **Correct Option (`a` / `b` / `c` / `d`):** d
- **Explanation (shown after answering correctly):** VASP (vasodilator-stimulated phosphoprotein) binds the barbed ends of F-actin, recruiting profilin–actin monomers to accelerate elongation while competing against capping proteins that would otherwise arrest filament growth.
