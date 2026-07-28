import { useState, useRef } from "react";

const CATEGORY_INFO = {
  Dog: { color: "#FF8A5B" },
  Cat: { color: "#B983FF" },
  Rabbit: { color: "#FF6FA5" },
  Bird: { color: "#4ECDC4" },
  Hamster: { color: "#FFC93C" },
};

const PETS = [
  { id: 1, name: "Biscuit", category: "Dog", emoji: "🐶", age: "2 yrs", blurb: "Loves belly rubs and chasing tennis balls. Great with kids." },
  { id: 2, name: "Luna", category: "Cat", emoji: "🐱", age: "1 yr", blurb: "A curious little shadow who naps in sunbeams and boxes." },
  { id: 3, name: "Thumper", category: "Rabbit", emoji: "🐰", age: "8 mo", blurb: "Hops around the yard all day, gentle and quiet." },
  { id: 4, name: "Sky", category: "Bird", emoji: "🐦", age: "3 yrs", blurb: "Whistles tunes back at you, very chatty in the morning." },
  { id: 5, name: "Peanut", category: "Hamster", emoji: "🐹", age: "6 mo", blurb: "Tiny, fluffy, and runs on the wheel all night long." },
  { id: 6, name: "Max", category: "Dog", emoji: "🐕", age: "4 yrs", blurb: "Calm senior gentleman who just wants a cozy couch." },
];

const FLOATERS = [
  { emoji: "🐶", cls: "floatA", top: "6%", left: "4%", size: 42, delay: "0s" },
  { emoji: "🐱", cls: "floatB", top: "14%", left: "88%", size: 38, delay: "0.6s" },
  { emoji: "🐰", cls: "floatC", top: "80%", left: "6%", size: 40, delay: "1.1s" },
  { emoji: "🐦", cls: "floatD", top: "8%", left: "45%", size: 30, delay: "0.3s" },
  { emoji: "🐹", cls: "floatA", top: "84%", left: "84%", size: 34, delay: "1.6s" },
  { emoji: "🐾", cls: "floatE", top: "45%", left: "2%", size: 26, delay: "0.9s" },
  { emoji: "🐾", cls: "floatE", top: "40%", left: "94%", size: 26, delay: "1.4s" },
  { emoji: "💛", cls: "floatE", top: "30%", left: "12%", size: 22, delay: "1.2s" },
  { emoji: "💕", cls: "floatB", top: "20%", left: "20%", size: 20, delay: "0.4s" },
];

const emptyForm = { name: "", petId: "", status: "Ready for pickup", description: "" };

export default function PetSwipeAdopt() {
  const [deck, setDeck] = useState(PETS);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState(null); // 'left' | 'right' | null
  const [stage, setStage] = useState("swiping"); // swiping | form | done | empty
  const [selectedPet, setSelectedPet] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [confetti, setConfetti] = useState([]);
  const startX = useRef(0);
  const cardRef = useRef(null);

  const current = deck[0];
  const next = deck[1];

  const finishSwipe = (dir) => {
    if (!current || exiting) return;
    setExiting(dir);
    setTimeout(() => {
      if (dir === "right") {
        setSelectedPet(current);
        setForm({
          name: current.name,
          petId: `PET-2026-${String(current.id).padStart(3, "0")}`,
          status: "Ready for pickup",
          description: current.blurb,
        });
        setStage("form");
      }
      setDeck((d) => {
        const rest = d.slice(1);
        if (dir === "left" && rest.length === 0) setStage((s) => (s === "form" ? s : "empty"));
        return rest;
      });
      setExiting(null);
      setDragX(0);
    }, 260);
  };

  const onPointerDown = (e) => {
    if (exiting) return;
    setDragging(true);
    startX.current = (e.touches ? e.touches[0].clientX : e.clientX);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    setDragX(x - startX.current);
  };
  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (dragX > 110) finishSwipe("right");
    else if (dragX < -110) finishSwipe("left");
    else setDragX(0);
  };

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.petId.trim()) {
      setError("This good pet needs a name AND an ID — fill both in!");
      return;
    }
    setError("");
    setStage("done");
  };

  const burstConfetti = () => {
    const pieces = Array.from({ length: 16 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      left: 50 + (Math.random() * 60 - 30),
      hue: Math.floor(Math.random() * 360),
      rot: Math.floor(Math.random() * 360),
      delay: Math.random() * 0.15,
    }));
    setConfetti(pieces);
    setTimeout(() => setConfetti([]), 1200);
  };

  const meetAnother = () => {
    setStage(deck.length ? "swiping" : "empty");
    setSelectedPet(null);
    setForm(emptyForm);
    setError("");
  };

  const reshuffle = () => {
    setDeck(PETS);
    setStage("swiping");
    setSelectedPet(null);
    setForm(emptyForm);
    setError("");
  };

  const rotate = dragX / 18;
  const likeOpacity = Math.min(Math.max(dragX / 100, 0), 1);
  const nopeOpacity = Math.min(Math.max(-dragX / 100, 0), 1);
  const exitTransform =
    exiting === "right"
      ? "translate(560px,-40px) rotate(28deg)"
      : exiting === "left"
      ? "translate(-560px,-40px) rotate(-28deg)"
      : null;

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        @keyframes bgShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes floatA { 0%,100%{transform:translate(0,0) rotate(-6deg)} 50%{transform:translate(10px,-22px) rotate(8deg)} }
        @keyframes floatB { 0%,100%{transform:translate(0,0) rotate(5deg)} 50%{transform:translate(-14px,18px) rotate(-8deg)} }
        @keyframes floatC { 0%,100%{transform:translate(0,0) scale(1) rotate(0deg)} 50%{transform:translate(16px,10px) scale(1.12) rotate(10deg)} }
        @keyframes floatD { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-26px) rotate(-10deg)} }
        @keyframes floatE { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.55} 50%{transform:translateY(-14px) rotate(20deg);opacity:.9} }
        .floatA{animation:floatA 4.2s ease-in-out infinite}
        .floatB{animation:floatB 5s ease-in-out infinite}
        .floatC{animation:floatC 4.6s ease-in-out infinite}
        .floatD{animation:floatD 3.8s ease-in-out infinite}
        .floatE{animation:floatE 3.2s ease-in-out infinite}
        @keyframes wiggle { 0%,100%{transform:rotate(-2deg)} 50%{transform:rotate(2deg)} }
        @keyframes popIn { 0%{transform:scale(.3) rotate(-8deg);opacity:0} 70%{transform:scale(1.08) rotate(2deg);opacity:1} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes pulseDot { 0%,100%{box-shadow:0 0 0 0 currentColor;opacity:1} 70%{box-shadow:0 0 0 8px transparent;opacity:.7} }
        @keyframes confettiFall { 0%{transform:translateY(0) rotate(0deg);opacity:1} 100%{transform:translateY(220px) rotate(540deg);opacity:0} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }
        @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .pac-title{animation:wiggle 2.6s ease-in-out infinite;display:inline-block}
        .pac-panel{animation:popIn .5s cubic-bezier(.34,1.56,.64,1) both}
        .pac-btn{transition:transform .18s ease, box-shadow .18s ease; cursor:pointer}
        .pac-btn:hover{transform:translateY(-3px) rotate(-1deg) scale(1.04)}
        .pac-btn:active{transform:translateY(0) scale(.97)}
        .pac-input:focus,.pac-select:focus,.pac-textarea:focus{outline:none;border-color:#FF6FA5 !important;box-shadow:0 0 0 4px rgba(255,111,165,.18) !important}
        .pac-radio-pill{transition:all .2s ease;cursor:pointer}
        .pac-radio-pill:hover{transform:scale(1.05)}
        .pac-error{animation:shake .4s ease}
        .pac-confetti{position:absolute;top:0;pointer-events:none;font-size:18px;animation:confettiFall 1.1s ease-in forwards}
        .swipe-btn{transition:transform .15s ease, box-shadow .15s ease; cursor:pointer}
        .swipe-btn:hover{transform:scale(1.12)}
        .swipe-btn:active{transform:scale(.92)}
        .stamp{position:absolute;top:36px;padding:8px 18px;border:4px solid;border-radius:12px;font-family:'Baloo 2',cursive;font-weight:800;font-size:26px;letter-spacing:2px;pointer-events:none}
      `}</style>

      {FLOATERS.map((f, i) => (
        <span key={i} className={f.cls} style={{ position: "fixed", top: f.top, left: f.left, fontSize: f.size, opacity: 0.5, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.12))", animationDelay: f.delay, zIndex: 0, userSelect: "none", pointerEvents: "none" }}>
          {f.emoji}
        </span>
      ))}

      <div style={styles.content}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <h1 className="pac-title" style={styles.h1}>🐾 PawSwipe 🐾</h1>
          <p style={styles.subtitle}>
            {stage === "swiping" && "Swipe right to adopt, left to pass"}
            {stage === "form" && `Great choice! Tell us more about ${selectedPet?.name}`}
            {stage === "done" && "Adoption card created 🎉"}
            {stage === "empty" && "That's everyone for today"}
          </p>
        </div>

        {stage === "swiping" && (
          <div style={styles.deckWrap}>
            {next && (
              <div style={{ ...styles.swipeCard, transform: "scale(0.94) translateY(14px)", opacity: 0.7, zIndex: 1 }}>
                <PetCardBody pet={next} />
              </div>
            )}
            {current && (
              <div
                ref={cardRef}
                style={{
                  ...styles.swipeCard,
                  zIndex: 2,
                  transform: exitTransform || `translateX(${dragX}px) rotate(${rotate}deg)`,
                  transition: dragging ? "none" : "transform 0.35s cubic-bezier(.34,1.56,.64,1)",
                  cursor: dragging ? "grabbing" : "grab",
                }}
                onMouseDown={onPointerDown}
                onMouseMove={onPointerMove}
                onMouseUp={onPointerUp}
                onMouseLeave={onPointerUp}
                onTouchStart={onPointerDown}
                onTouchMove={onPointerMove}
                onTouchEnd={onPointerUp}
              >
                <div className="stamp" style={{ left: 24, color: "#3FC97C", borderColor: "#3FC97C", opacity: likeOpacity, transform: `rotate(-14deg)` }}>ADOPT</div>
                <div className="stamp" style={{ right: 24, color: "#FF5E5E", borderColor: "#FF5E5E", opacity: nopeOpacity, transform: `rotate(14deg)` }}>PASS</div>
                <PetCardBody pet={current} />
              </div>
            )}

            {current && (
              <div style={styles.swipeButtons}>
                <button className="swipe-btn" style={styles.passBtn} onClick={() => finishSwipe("left")} aria-label="Pass">✖</button>
                <button className="swipe-btn" style={styles.likeBtn} onClick={() => finishSwipe("right")} aria-label="Adopt">💚</button>
              </div>
            )}
          </div>
        )}

        {stage === "empty" && (
          <div className="pac-panel" style={styles.emptyPanel}>
            <div style={{ fontSize: 52, marginBottom: 10 }}>🐾✨</div>
            <p style={{ fontWeight: 700, color: "#5A5A65", marginBottom: 18 }}>
              You've seen every pet in today's batch. Check back later or start over!
            </p>
            <button className="pac-btn" style={styles.primaryBtn} onClick={reshuffle}>🔄 See Pets Again</button>
          </div>
        )}

        {stage === "form" && selectedPet && (
          <form onSubmit={handleSubmit} className="pac-panel" style={styles.formPanel}>
            <div style={styles.matchBanner}>
              <span style={{ fontSize: 34 }}>{selectedPet.emoji}</span>
              <div>
                <div style={{ fontWeight: 800, color: "#28A25A" }}>It's a match!</div>
                <div style={{ fontSize: 13, color: "#7A7A85" }}>Fill in a few details to complete the adoption card</div>
              </div>
            </div>

            <label style={styles.label}>Pet Name</label>
            <input className="pac-input" style={styles.input} type="text" value={form.name} onChange={handleChange("name")} />

            <label style={styles.label}>Pet ID / Code</label>
            <input className="pac-input" style={styles.input} type="text" value={form.petId} onChange={handleChange("petId")} />

            <label style={styles.label}>Category</label>
            <input className="pac-input" style={{ ...styles.input, background: "#F4F2FB", color: "#7A7A85" }} type="text" value={selectedPet.category} disabled />

            <label style={styles.label}>Pickup Status</label>
            <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
              {["Ready for pickup", "Pending review"].map((s) => (
                <label
                  key={s}
                  className="pac-radio-pill"
                  style={{
                    ...styles.radioPill,
                    background: form.status === s ? (s === "Ready for pickup" ? "#3FC97C" : "#FF5E5E") : "#fff",
                    color: form.status === s ? "#fff" : "#555",
                    borderColor: s === "Ready for pickup" ? "#3FC97C" : "#FF5E5E",
                  }}
                >
                  <input type="radio" name="status" value={s} checked={form.status === s} onChange={handleChange("status")} style={{ display: "none" }} />
                  {s === "Ready for pickup" ? "💚 Ready for pickup" : "❤️ Pending review"}
                </label>
              ))}
            </div>

            <label style={styles.label}>More Details</label>
            <textarea className="pac-textarea" style={{ ...styles.input, minHeight: 90, resize: "vertical" }} value={form.description} onChange={handleChange("description")} />

            {error && <div className="pac-error" style={styles.error}>{error}</div>}

            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button type="submit" className="pac-btn" style={styles.primaryBtn}>💾 Confirm Adoption</button>
              <button type="button" className="pac-btn" style={styles.secondaryBtn} onClick={() => finishSwipe("left") || setStage(deck.length ? "swiping" : "empty")}>
                Back to Swiping
              </button>
            </div>
          </form>
        )}

        {stage === "done" && selectedPet && (
          <div className="pac-panel" style={{ ...styles.card, borderColor: CATEGORY_INFO[selectedPet.category].color }}>
            <div style={{ position: "relative" }}>
              {confetti.map((p) => (
                <span key={p.id} className="pac-confetti" style={{ left: `${p.left}%`, color: `hsl(${p.hue},80%,55%)`, animationDelay: `${p.delay}s`, transform: `rotate(${p.rot}deg)` }}>🎊</span>
              ))}
            </div>
            <div style={{ ...styles.cardEmojiWrap, background: CATEGORY_INFO[selectedPet.category].color + "22" }}>
              <span style={{ fontSize: 52 }}>{selectedPet.emoji}</span>
            </div>
            <h2 style={{ ...styles.cardName, color: CATEGORY_INFO[selectedPet.category].color }}>{form.name}</h2>
            <div style={styles.badgeRow}>
              <span style={{ ...styles.badge, background: "#F1EFFF", color: "#6C5CE7" }}>🆔 {form.petId}</span>
              <span style={{ ...styles.badge, background: CATEGORY_INFO[selectedPet.category].color + "22", color: CATEGORY_INFO[selectedPet.category].color }}>{selectedPet.emoji} {selectedPet.category}</span>
              <span style={{ ...styles.badge, background: form.status === "Ready for pickup" ? "#E4FBEE" : "#FFEAEA", color: form.status === "Ready for pickup" ? "#28A25A" : "#E03A3A" }}>
                <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: form.status === "Ready for pickup" ? "#28A25A" : "#E03A3A", marginRight: 6, animation: "pulseDot 1.6s ease-in-out infinite" }} />
                {form.status}
              </span>
            </div>
            {form.description && <p style={styles.cardDesc}>{form.description}</p>}
            <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center" }}>
              <button className="pac-btn" style={styles.primaryBtn} onClick={burstConfetti}>🐾 Celebrate</button>
              <button className="pac-btn" style={styles.secondaryBtn} onClick={meetAnother}>👉 Keep Swiping</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PetCardBody({ pet }) {
  const info = CATEGORY_INFO[pet.category];
  return (
    <>
      <div style={{ ...styles.swipeEmojiWrap, background: info.color + "22" }}>
        <span style={{ fontSize: 76, animation: "bob 2.4s ease-in-out infinite", display: "inline-block" }}>{pet.emoji}</span>
      </div>
      <h2 style={{ ...styles.cardName, color: info.color, marginTop: 14 }}>{pet.name}, {pet.age}</h2>
      <span style={{ ...styles.badge, background: info.color + "22", color: info.color }}>{pet.category}</span>
      <p style={{ ...styles.cardDesc, marginTop: 14 }}>{pet.blurb}</p>
    </>
  );
}

const styles = {
  page: { minHeight: "100vh", width: "100%", position: "relative", overflow: "hidden", fontFamily: "'Nunito', sans-serif", background: "linear-gradient(120deg, #FFE8D6, #FFF2E0, #E9F9F2, #F1EFFF)", backgroundSize: "300% 300%", animation: "bgShift 12s ease infinite", padding: "40px 16px" },
  content: { position: "relative", zIndex: 2, maxWidth: 420, margin: "0 auto" },
  h1: { fontFamily: "'Baloo 2', cursive", fontSize: "clamp(26px, 5vw, 34px)", color: "#6C5CE7", margin: 0, textShadow: "2px 2px 0 #FFD23F55" },
  subtitle: { marginTop: 6, color: "#7A7A85", fontWeight: 600, minHeight: 20 },
  deckWrap: { position: "relative", height: 460, userSelect: "none" },
  swipeCard: { position: "absolute", inset: 0, background: "rgba(255,255,255,0.95)", borderRadius: 30, border: "3px solid #FFD23F", boxShadow: "0 20px 44px rgba(108,92,231,0.2)", padding: "30px 24px", textAlign: "center", touchAction: "none" },
  swipeEmojiWrap: { width: 130, height: 130, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "10px auto 0" },
  swipeButtons: { display: "flex", justifyContent: "center", gap: 26, marginTop: 18, position: "relative", zIndex: 3 },
  passBtn: { width: 58, height: 58, borderRadius: "50%", border: "none", background: "#fff", boxShadow: "0 8px 18px rgba(255,94,94,0.35)", fontSize: 22, color: "#FF5E5E" },
  likeBtn: { width: 58, height: 58, borderRadius: "50%", border: "none", background: "#fff", boxShadow: "0 8px 18px rgba(63,201,124,0.35)", fontSize: 22 },
  emptyPanel: { background: "rgba(255,255,255,0.9)", borderRadius: 28, border: "3px solid #FFD23F", padding: "40px 26px", textAlign: "center" },
  formPanel: { background: "rgba(255,255,255,0.9)", backdropFilter: "blur(6px)", border: "3px solid #FFD23F", borderRadius: 28, padding: "26px 24px", boxShadow: "0 18px 40px rgba(108,92,231,0.18)" },
  matchBanner: { display: "flex", alignItems: "center", gap: 12, background: "#E4FBEE", borderRadius: 16, padding: "10px 14px", marginBottom: 16 },
  label: { display: "block", fontWeight: 700, color: "#4A4A55", marginBottom: 6, marginTop: 14, fontSize: 14 },
  input: { width: "100%", padding: "12px 14px", borderRadius: 14, border: "2px solid #E7E3F5", fontSize: 15, fontFamily: "'Nunito', sans-serif", background: "#FCFBFF" },
  radioPill: { flex: 1, textAlign: "center", padding: "10px 12px", borderRadius: 999, border: "2px solid", fontWeight: 700, fontSize: 13.5 },
  error: { background: "#FFEAEA", color: "#E03A3A", padding: "10px 14px", borderRadius: 12, marginTop: 14, fontWeight: 700, fontSize: 13.5 },
  primaryBtn: { flex: 1, background: "linear-gradient(135deg, #FF6FA5, #FF8A5B)", color: "#fff", border: "none", padding: "13px 18px", borderRadius: 16, fontWeight: 800, fontSize: 15, fontFamily: "'Baloo 2', cursive", boxShadow: "0 8px 18px rgba(255,111,165,0.4)" },
  secondaryBtn: { background: "#fff", color: "#6C5CE7", border: "2px solid #E7E3F5", padding: "13px 18px", borderRadius: 16, fontWeight: 800, fontSize: 15, fontFamily: "'Baloo 2', cursive" },
  card: { background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)", border: "4px solid", borderRadius: 32, padding: "32px 26px", textAlign: "center", boxShadow: "0 22px 50px rgba(0,0,0,0.14)", position: "relative", overflow: "hidden" },
  cardEmojiWrap: { width: 96, height: 96, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" },
  cardName: { fontFamily: "'Baloo 2', cursive", fontSize: 26, margin: "0 0 12px" },
  badgeRow: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 14 },
  badge: { padding: "6px 12px", borderRadius: 999, fontWeight: 700, fontSize: 13 },
  cardDesc: { color: "#5A5A65", fontSize: 15, lineHeight: 1.6, margin: "0 auto", maxWidth: 360 },
};
