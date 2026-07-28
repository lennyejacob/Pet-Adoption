import { useState, useRef, useEffect } from "react";

const CATEGORY_INFO = {
  Dog: { color: "#FF8A5B", emoji: "🐶" },
  Cat: { color: "#B983FF", emoji: "🐱" },
  Rabbit: { color: "#FF6FA5", emoji: "🐰" },
  Bird: { color: "#3FB8B0", emoji: "🐦" },
  Hamster: { color: "#F0AE1E", emoji: "🐹" },
  Fish: { color: "#2E9BD6", emoji: "🐠" },
  Turtle: { color: "#3F9A55", emoji: "🐢" },
  Cow: { color: "#9C6B3E", emoji: "🐄", requiresFarm: true },
};

const SHOP_PRODUCTS = {
  Dog: [{ name: "Chew Toy Bundle", emoji: "🦴", price: 349 }, { name: "Cozy Dog Bed", emoji: "🛏️", price: 1499 }, { name: "Premium Kibble 5kg", emoji: "🍖", price: 899 }, { name: "Leash & Collar Set", emoji: "🦮", price: 599 }],
  Cat: [{ name: "Scratching Post", emoji: "🪵", price: 999 }, { name: "Plush Cat Bed", emoji: "🛏️", price: 1199 }, { name: "Cat Food 3kg", emoji: "🐟", price: 649 }, { name: "Feather Wand Toy", emoji: "🪶", price: 249 }],
  Rabbit: [{ name: "Hay Feeder", emoji: "🌾", price: 399 }, { name: "Rabbit Hutch", emoji: "🏠", price: 2499 }, { name: "Chew Sticks Pack", emoji: "🥕", price: 199 }, { name: "Water Bottle", emoji: "💧", price: 249 }],
  Bird: [{ name: "Bird Cage", emoji: "🏙️", price: 1799 }, { name: "Seed Mix 2kg", emoji: "🌻", price: 449 }, { name: "Perch Swing", emoji: "🪀", price: 299 }, { name: "Millet Spray Pack", emoji: "🌾", price: 199 }],
  Hamster: [{ name: "Exercise Wheel", emoji: "🎡", price: 449 }, { name: "Hamster Cage", emoji: "🏠", price: 1299 }, { name: "Soft Bedding", emoji: "🧻", price: 299 }, { name: "Seed & Nut Mix", emoji: "🥜", price: 249 }],
  Fish: [{ name: "Aquarium Tank 40L", emoji: "🪟", price: 1899 }, { name: "Water Filter", emoji: "🌀", price: 799 }, { name: "Fish Flakes", emoji: "🍤", price: 199 }, { name: "Decorative Plants Set", emoji: "🌿", price: 349 }],
  Turtle: [{ name: "Turtle Tank & Dock", emoji: "🪟", price: 2299 }, { name: "UVB Basking Lamp", emoji: "💡", price: 999 }, { name: "Turtle Pellets", emoji: "🥬", price: 249 }, { name: "Basking Platform", emoji: "🪨", price: 449 }],
  Cow: [{ name: "Hay Bale Bundle", emoji: "🌾", price: 1299 }, { name: "Cattle Feed 20kg", emoji: "🌽", price: 1799 }, { name: "Water Trough", emoji: "🪣", price: 2199 }, { name: "Grooming Brush", emoji: "🧹", price: 349 }],
};

const DONATE_AMOUNTS = [199, 499, 999, 1999];

const SLOT_LABELS = { hat: "Hat", eyes: "Eyewear", neck: "Neck", back: "Back" };
const ACCESSORIES = [
  { id: "hat_top", slot: "hat", name: "Top Hat", emoji: "🎩", price: 249, type: "accessory" },
  { id: "hat_cap", slot: "hat", name: "Sporty Cap", emoji: "🧢", price: 199, type: "accessory" },
  { id: "hat_sun", slot: "hat", name: "Sun Hat", emoji: "👒", price: 229, type: "accessory" },
  { id: "hat_crown", slot: "hat", name: "Royal Crown", emoji: "👑", price: 399, type: "accessory" },
  { id: "eyes_shades", slot: "eyes", name: "Cool Shades", emoji: "🕶️", price: 199, type: "accessory" },
  { id: "eyes_glasses", slot: "eyes", name: "Round Glasses", emoji: "👓", price: 179, type: "accessory" },
  { id: "neck_bow", slot: "neck", name: "Bow Tie", emoji: "🎀", price: 149, type: "accessory" },
  { id: "neck_bandana", slot: "neck", name: "Bandana", emoji: "🧣", price: 179, type: "accessory" },
  { id: "back_cape", slot: "back", name: "Hero Cape", emoji: "🦸", price: 299, type: "accessory" },
  { id: "back_pack", slot: "back", name: "Tiny Backpack", emoji: "🎒", price: 349, type: "accessory" },
];

const FLOATERS = [
  { emoji: "🐶", cls: "floatA", top: "6%", left: "4%", size: 42, delay: "0s" },
  { emoji: "🐱", cls: "floatB", top: "14%", left: "88%", size: 38, delay: "0.6s" },
  { emoji: "🐰", cls: "floatC", top: "80%", left: "6%", size: 40, delay: "1.1s" },
  { emoji: "🐦", cls: "floatD", top: "8%", left: "45%", size: 30, delay: "0.3s" },
  { emoji: "🐹", cls: "floatA", top: "84%", left: "84%", size: 34, delay: "1.6s" },
  { emoji: "🐠", cls: "floatB", top: "60%", left: "90%", size: 28, delay: "0.7s" },
  { emoji: "🐢", cls: "floatC", top: "68%", left: "10%", size: 30, delay: "1.0s" },
  { emoji: "🐾", cls: "floatE", top: "45%", left: "2%", size: 26, delay: "0.9s" },
  { emoji: "🐾", cls: "floatE", top: "40%", left: "94%", size: 26, delay: "1.4s" },
  { emoji: "💛", cls: "floatE", top: "30%", left: "12%", size: 22, delay: "1.2s" },
  { emoji: "💕", cls: "floatB", top: "20%", left: "20%", size: 20, delay: "0.4s" },
];

const QUIZ_QUESTIONS = [
  { key: "space", label: "Where do you live?", options: ["Apartment", "House with yard", "Farm or farmhouse"] },
  { key: "schedule", label: "What's your day usually like?", options: ["Home most of the day", "Away 8+ hours", "Flexible / mixed"] },
  { key: "experience", label: "Your experience with pets?", options: ["First-time owner", "Some experience", "Very experienced"] },
  { key: "energy", label: "Energy you'd like to match?", options: ["Calm & low-key", "Moderate playtime", "High energy"] },
  { key: "noise", label: "Noise tolerance?", options: ["Prefer quiet", "Okay with some noise"] },
];

const CATEGORY_TRAITS = {
  Dog: { space: ["House with yard", "Farm or farmhouse"], schedule: ["Home most of the day", "Flexible / mixed"], experience: ["Some experience", "Very experienced"], energy: ["Moderate playtime", "High energy"], noise: ["Okay with some noise"] },
  Cat: { space: ["Apartment", "House with yard"], schedule: ["Away 8+ hours", "Flexible / mixed"], experience: ["First-time owner", "Some experience", "Very experienced"], energy: ["Calm & low-key", "Moderate playtime"], noise: ["Prefer quiet", "Okay with some noise"] },
  Rabbit: { space: ["Apartment", "House with yard"], schedule: ["Home most of the day", "Flexible / mixed"], experience: ["Some experience", "Very experienced"], energy: ["Calm & low-key"], noise: ["Prefer quiet"] },
  Bird: { space: ["Apartment", "House with yard"], schedule: ["Home most of the day"], experience: ["Some experience", "Very experienced"], energy: ["Moderate playtime", "High energy"], noise: ["Okay with some noise"] },
  Hamster: { space: ["Apartment"], schedule: ["Away 8+ hours", "Flexible / mixed"], experience: ["First-time owner"], energy: ["Calm & low-key"], noise: ["Prefer quiet"] },
  Fish: { space: ["Apartment", "House with yard"], schedule: ["Away 8+ hours"], experience: ["First-time owner"], energy: ["Calm & low-key"], noise: ["Prefer quiet"] },
  Turtle: { space: ["Apartment", "House with yard", "Farm or farmhouse"], schedule: ["Away 8+ hours", "Flexible / mixed"], experience: ["First-time owner", "Some experience"], energy: ["Calm & low-key"], noise: ["Prefer quiet"] },
  Cow: { space: ["Farm or farmhouse"], schedule: ["Flexible / mixed"], experience: ["Very experienced"], energy: ["High energy", "Moderate playtime"], noise: ["Okay with some noise"] },
};

function computeMatch(answers) {
  const ownsFarm = answers.space === "Farm or farmhouse";
  let best = null;
  let bestScore = -1;
  Object.keys(CATEGORY_TRAITS).forEach((cat) => {
    if (cat === "Cow" && !ownsFarm) return;
    const traits = CATEGORY_TRAITS[cat];
    let score = 0;
    Object.keys(answers).forEach((q) => {
      if (traits[q] && traits[q].includes(answers[q])) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      best = cat;
    }
  });
  return { category: best, ownsFarm };
}

const ADOPTION_CENTER = {
  name: "Cuddles Adoption Center",
  address: "142 MG Road, Bengaluru, Karnataka 560001",
  lat: 12.9716,
  lng: 77.5946,
  hours: "10:00 AM – 7:00 PM, Tue–Sun",
};

function toRad(deg) { return (deg * Math.PI) / 180; }
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const emptyForm = { name: "", petId: "", status: "Ready for pickup", description: "" };
const emptyNewPet = { name: "", category: "Dog", age: "", description: "" };
const emptyQuiz = { space: "", schedule: "", experience: "", energy: "", noise: "" };

export default function PetSwipeAdopt() {
  const [pets, setPets] = useState([]); // Starts empty, fills from database
  const [view, setView] = useState("categories"); 
  const [category, setCategory] = useState(null);
  const [deck, setDeck] = useState([]);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState(null);
  const [stage, setStage] = useState("swiping"); 
  const [selectedPet, setSelectedPet] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [confetti, setConfetti] = useState([]);
  const startX = useRef(0);
  const cardRef = useRef(null);
  const trackingTimer = useRef(null);

  // FETCH DATA ON LOAD
  useEffect(() => {
    fetch('http://localhost:5000/api/pets')
      .then(res => res.json())
      .then(data => setPets(data))
      .catch(err => console.error("Error fetching pets:", err));
  }, []);

  const [newPet, setNewPet] = useState(emptyNewPet);
  const [newPetError, setNewPetError] = useState("");
  const [listedConfirm, setListedConfirm] = useState(false);

  const [donateAmount, setDonateAmount] = useState(null);
  const [donateCustom, setDonateCustom] = useState("");
  const [donated, setDonated] = useState(false);

  const [shopCategory, setShopCategory] = useState(null);
  const [shopTab, setShopTab] = useState("supplies"); 
  const [cart, setCart] = useState({}); 
  const [checkedOut, setCheckedOut] = useState(false);

  const [ownedAccessories, setOwnedAccessories] = useState([]); 
  const [equipped, setEquipped] = useState({ hat: null, eyes: null, neck: null, back: null });

  const [quizAnswers, setQuizAnswers] = useState(emptyQuiz);
  const [quizResult, setQuizResult] = useState(null); 
  const [ownsFarm, setOwnsFarm] = useState(false);
  const [lockedNotice, setLockedNotice] = useState(false);

  const [locStatus, setLocStatus] = useState("idle"); 
  const [userLoc, setUserLoc] = useState(null); 
  const [locError, setLocError] = useState("");
  const [deliveryChoice, setDeliveryChoice] = useState(null); 
  const [deliveryConfirmed, setDeliveryConfirmed] = useState(false);
  const [trackingProgress, setTrackingProgress] = useState(0);

  const current = deck[0];
  const next = deck[1];
  const allAnswered = QUIZ_QUESTIONS.every((q) => quizAnswers[q.key]);
  const distance = userLoc ? distanceKm(userLoc.lat, userLoc.lng, ADOPTION_CENTER.lat, ADOPTION_CENTER.lng) : null;
  const etaMinutes = distance ? Math.max(15, Math.round(distance * 3)) : null;

  const openCategory = (cat) => {
    if (CATEGORY_INFO[cat].requiresFarm && !ownsFarm) {
      setLockedNotice(true);
      return;
    }
    setCategory(cat);
    setDeck(pets.filter((p) => p.category === cat));
    setStage("swiping");
    setSelectedPet(null);
    setForm(emptyForm);
    setError("");
    setDragX(0);
    setView("swipe");
  };

  const backToCategories = () => {
    setView("categories");
    setCategory(null);
    setDeck([]);
    setStage("swiping");
    setLockedNotice(false);
    if (trackingTimer.current) {
      clearInterval(trackingTimer.current);
      trackingTimer.current = null;
    }
  };

  const finishSwipe = (dir) => {
    if (!current || exiting) return;
    setExiting(dir);
    setTimeout(() => {
      if (dir === "right") {
        setSelectedPet(current);
        setForm({
          name: current.name,
          petId: `PET-2026-${String(current._id || current.id).slice(-4)}`,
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

  const deleteCurrentPet = async () => {
    if(!current) return;
    try {
      await fetch(`http://localhost:5000/api/pets/${current._id}`, { method: 'DELETE' });
      setPets(pets.filter(p => p._id !== current._id));
      finishSwipe("left"); // Move to next card
    } catch(err) {
      console.error("Failed to delete", err);
    }
  };

  const onPointerDown = (e) => {
    if (exiting) return;
    setDragging(true);
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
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
    setDeck(pets.filter((p) => p.category === category));
    setStage("swiping");
    setSelectedPet(null);
    setForm(emptyForm);
    setError("");
  };

  const openListPet = () => {
    setNewPet(emptyNewPet);
    setNewPetError("");
    setListedConfirm(false);
    setView("list-pet");
  };

  const handleNewPetChange = (field) => (e) => setNewPet({ ...newPet, [field]: e.target.value });

  const submitNewPet = async (e) => {
    e.preventDefault();
    if (!newPet.name.trim()) {
      setNewPetError("Give this pet a name before listing them!");
      return;
    }
    setNewPetError("");
    
    const petData = {
      name: newPet.name.trim(),
      category: newPet.category,
      emoji: CATEGORY_INFO[newPet.category].emoji,
      age: newPet.age.trim() || "Unknown age",
      blurb: newPet.description.trim() || "A lovely companion looking for a home.",
    };
    
    try {
      const response = await fetch('http://localhost:5000/api/pets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(petData)
      });
      const savedPet = await response.json();
      setPets((p) => [...p, savedPet]); 
      setListedConfirm(true);
    } catch (err) {
      setNewPetError("Database error! Make sure your Node server is running.");
    }
  };

  const listAnother = () => {
    setNewPet(emptyNewPet);
    setNewPetError("");
    setListedConfirm(false);
  };

  const finalDonateAmount = donateCustom ? Number(donateCustom) : donateAmount;

  const submitDonation = () => {
    if (!finalDonateAmount || finalDonateAmount <= 0) return;
    setDonated(true);
  };

  const donateAgain = () => {
    setDonateAmount(null);
    setDonateCustom("");
    setDonated(false);
  };

  const openShop = (cat, tab = "supplies") => {
    setShopCategory(cat);
    setShopTab(tab);
    setCart({});
    setCheckedOut(false);
    setView("shop");
  };

  const addToCart = (product) => {
    setCart((c) => {
      const existing = c[product.name];
      return {
        ...c,
        [product.name]: {
          qty: (existing?.qty || 0) + 1,
          price: product.price,
          emoji: product.emoji,
          type: product.type || "supply",
          slot: product.slot,
          id: product.id,
        },
      };
    });
  };

  const cartCount = Object.values(cart).reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = Object.values(cart).reduce((sum, i) => sum + i.qty * i.price, 0);
  const cartAccessoryIds = Object.values(cart).filter((i) => i.type === "accessory").map((i) => i.id);

  const checkout = () => {
    if (cartCount === 0) return;
    if (cartAccessoryIds.length) {
      setOwnedAccessories((prev) => Array.from(new Set([...prev, ...cartAccessoryIds])));
    }
    setCheckedOut(true);
  };

  const openDressUp = () => setView("dress-up");

  const toggleAccessory = (accessory) => {
    setEquipped((prev) => ({
      ...prev,
      [accessory.slot]: prev[accessory.slot] === accessory.id ? null : accessory.id,
    }));
  };

  const getAccessory = (id) => ACCESSORIES.find((a) => a.id === id);

  const openQuiz = () => {
    setLockedNotice(false);
    setView("quiz");
  };

  const setQuizAnswer = (key, value) => setQuizAnswers((q) => ({ ...q, [key]: value }));

  const submitQuiz = (e) => {
    e.preventDefault();
    if (!allAnswered) return;
    const result = computeMatch(quizAnswers);
    setQuizResult(result);
    setOwnsFarm(result.ownsFarm);
  };

  const retakeQuiz = () => {
    setQuizAnswers(emptyQuiz);
    setQuizResult(null);
  };

  const openDelivery = () => {
    setDeliveryChoice(null);
    setDeliveryConfirmed(false);
    setTrackingProgress(0);
    setView("delivery");
  };

  const locateMe = () => {
    if (!navigator.geolocation) {
      setLocStatus("unsupported");
      setLocError("This browser can't share location. You can still pick up in person.");
      return;
    }
    setLocStatus("locating");
    setLocError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocStatus("granted");
      },
      (err) => {
        setLocStatus("denied");
        setLocError(
          err.code === 1
            ? "Location access was declined. You can still choose pickup, or allow location for delivery."
            : "Couldn't fetch your location right now. Please try again."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const confirmDelivery = () => {
    setDeliveryConfirmed(true);
    if (deliveryChoice === "delivery") {
      setTrackingProgress(4);
      if (trackingTimer.current) clearInterval(trackingTimer.current);
      trackingTimer.current = setInterval(() => {
        setTrackingProgress((p) => {
          if (p >= 100) {
            clearInterval(trackingTimer.current);
            trackingTimer.current = null;
            return 100;
          }
          return Math.min(100, p + Math.round(6 + Math.random() * 10));
        });
      }, 900);
    }
  };

  const mapsUrl = userLoc
    ? `https://www.google.com/maps/dir/?api=1&origin=${userLoc.lat},${userLoc.lng}&destination=${ADOPTION_CENTER.lat},${ADOPTION_CENTER.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${ADOPTION_CENTER.lat},${ADOPTION_CENTER.lng}`;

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
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Baloo+2:wght@500;600;700;800&family=Quicksand:wght@500;600;700&display=swap');
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; padding: 0; width: 100%; min-height: 100%; }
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
        @keyframes bump { 0%{transform:scale(1)} 40%{transform:scale(1.25)} 100%{transform:scale(1)} }
        @keyframes ribbonIn { 0%{transform:translateY(-8px) scale(.7);opacity:0} 100%{transform:translateY(0) scale(1);opacity:1} }
        @keyframes driveAlong { 0%{left:6%} 100%{left:var(--truck-left, 90%)} }
        @keyframes radarPulse { 0%{transform:scale(0.6);opacity:.6} 100%{transform:scale(2.4);opacity:0} }
        .pac-title{animation:wiggle 2.6s ease-in-out infinite;display:inline-block}
        .pac-panel{animation:popIn .5s cubic-bezier(.34,1.56,.64,1) both}
        .pac-btn{transition:transform .18s ease, box-shadow .18s ease; cursor:pointer}
        .pac-btn:hover{transform:translateY(-3px) rotate(-1deg) scale(1.04)}
        .pac-btn:active{transform:translateY(0) scale(.97)}
        .pac-btn:disabled{opacity:.5;cursor:default;transform:none}
        .pac-input:focus,.pac-select:focus,.pac-textarea:focus{outline:none;border-color:#FF6FA5 !important;box-shadow:0 0 0 4px rgba(255,111,165,.18) !important}
        .pac-input:disabled{opacity:1;-webkit-text-fill-color:#5B5B68;color:#5B5B68}
        .pac-radio-pill{transition:all .2s ease;cursor:pointer}
        .pac-radio-pill:hover{transform:scale(1.05)}
        .pac-error{animation:shake .4s ease}
        .pac-confetti{position:absolute;top:0;pointer-events:none;font-size:18px;animation:confettiFall 1.1s ease-in forwards}
        .swipe-btn{transition:transform .15s ease, box-shadow .15s ease; cursor:pointer}
        .swipe-btn:hover{transform:scale(1.12)}
        .swipe-btn:active{transform:scale(.92)}
        .stamp{position:absolute;top:36px;padding:8px 18px;border:4px solid;border-radius:12px;font-family:'Baloo 2',cursive;font-weight:800;font-size:26px;letter-spacing:2px;pointer-events:none}
        .cat-card{transition:transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s ease; cursor:pointer; position:relative}
        .cat-card:hover{transform:translateY(-6px) scale(1.04) rotate(-1deg)}
        .cat-card:active{transform:translateY(-2px) scale(.98)}
        .cat-card.locked{cursor:pointer; filter:grayscale(0.55)}
        .cat-card.locked:hover{transform:translateY(-2px) scale(1.01) rotate(0deg)}
        .cat-emoji-spin{display:inline-block}
        .cat-card:hover .cat-emoji-spin{animation:bob 0.7s ease-in-out infinite}
        .back-link{transition:transform .15s ease; cursor:pointer}
        .back-link:hover{transform:translateX(-4px)}
        .action-card{transition:transform .2s ease, box-shadow .2s ease; cursor:pointer}
        .action-card:hover{transform:translateY(-4px); box-shadow:0 16px 30px rgba(108,92,231,0.18)}
        .amount-pill{transition:all .18s ease; cursor:pointer}
        .amount-pill:hover{transform:scale(1.06)}
        .product-card{transition:transform .18s ease, box-shadow .18s ease}
        .product-card:hover{transform:translateY(-4px); box-shadow:0 14px 26px rgba(0,0,0,0.1)}
        .cart-badge{animation:bump .3s ease}
        .match-ribbon{animation:ribbonIn .4s cubic-bezier(.34,1.56,.64,1) both}
        .delivery-option{transition:transform .18s ease, box-shadow .18s ease, border-color .18s ease; cursor:pointer}
        .delivery-option:hover{transform:translateY(-4px)}
        .radar-dot{position:relative}
        .radar-dot::after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid currentColor;animation:radarPulse 1.8s ease-out infinite}
      `}</style>

      {FLOATERS.map((f, i) => (
        <span key={i} className={f.cls} style={{ position: "fixed", top: f.top, left: f.left, fontSize: f.size, opacity: 0.5, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.12))", animationDelay: f.delay, zIndex: 0, userSelect: "none", pointerEvents: "none" }}>
          {f.emoji}
        </span>
      ))}

      <div style={styles.content}>
        {view === "categories" && (
          <>
            <div style={{ textAlign: "center", marginBottom: 30 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>🐾</span>
                <span style={styles.h1Text}>Cuddles</span>
                <span className="pac-title" style={{ display: "inline-block", animationDelay: "0.3s" }}>🐾</span>
              </h1>
              <p style={styles.subtitle}>Pick a category to start swiping</p>
            </div>

            <div className="action-card pac-panel" style={styles.matchCta} onClick={openQuiz}>
              <span style={{ fontSize: 30 }}>🧭</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#3457D5", fontSize: 17 }}>
                  Find Your Match{quizResult ? " · Retake" : ""}
                </div>
                <div style={{ color: "#5B5B68", fontSize: 13, fontWeight: 600 }}>
                  {quizResult
                    ? `Last result: ${CATEGORY_INFO[quizResult.category].emoji} ${quizResult.category}`
                    : "Answer a few questions and we'll suggest a great fit"}
                </div>
              </div>
              <span style={{ fontSize: 20, color: "#3457D5" }}>→</span>
            </div>

            {lockedNotice && (
              <div className="pac-panel" style={styles.lockNotice}>
                🔒 Cow adoption requires a farm or farmhouse.{" "}
                <span style={{ textDecoration: "underline", cursor: "pointer", fontWeight: 800 }} onClick={openQuiz}>
                  Take the match quiz
                </span>{" "}
                to check eligibility.
              </div>
            )}

            <div style={styles.catGrid}>
              {Object.keys(CATEGORY_INFO).map((cat, i) => {
                const info = CATEGORY_INFO[cat];
                const count = pets.filter((p) => p.category === cat).length;
                const locked = info.requiresFarm && !ownsFarm;
                const isMatch = quizResult && quizResult.category === cat;
                return (
                  <div
                    key={cat}
                    className={`cat-card pac-panel${locked ? " locked" : ""}`}
                    style={{
                      ...styles.catCard,
                      borderColor: info.color,
                      animationDelay: `${i * 0.06}s`,
                    }}
                    onClick={() => openCategory(cat)}
                  >
                    {isMatch && (
                      <div className="match-ribbon" style={styles.matchRibbon}>✨ Best match</div>
                    )}
                    {locked && (
                      <div style={styles.lockBadge}>🔒</div>
                    )}
                    <div style={{ ...styles.catEmojiWrap, background: info.color + "22" }}>
                      <span className="cat-emoji-spin" style={{ fontSize: 46 }}>{info.emoji}</span>
                    </div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: 18, color: info.color, marginTop: 10 }}>{cat}</div>
                    <div style={{ color: "#6E6E7C", fontSize: 13, fontWeight: 600, marginTop: 2 }}>
                      {locked ? "Farm required" : `${count} waiting to meet you`}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="action-card pac-panel"
              style={styles.listCta}
              onClick={openListPet}
            >
              <span style={{ fontSize: 30 }}>➕🐾</span>
              <div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#6C5CE7", fontSize: 17 }}>List a Pet for Adoption</div>
                <div style={{ color: "#5B5B68", fontSize: 13, fontWeight: 600 }}>Know an animal that needs a home? Add them here.</div>
              </div>
            </div>

            <div className="pac-panel" style={styles.donateCard}>
              {!donated ? (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <span style={{ fontSize: 28 }}>💛</span>
                    <div>
                      <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#A8760A", fontSize: 17 }}>Support a Shelter</div>
                      <div style={{ color: "#5B5B68", fontSize: 13, fontWeight: 600 }}>Every bit helps feed & care for these pets</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                    {DONATE_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        className="amount-pill"
                        style={{
                          ...styles.amountPill,
                          background: donateAmount === amt && !donateCustom ? "#FFD23F" : "#fff",
                          borderColor: "#FFD23F",
                        }}
                        onClick={() => {
                          setDonateAmount(amt);
                          setDonateCustom("");
                        }}
                      >
                        ₹{amt}
                      </button>
                    ))}
                    <input
                      type="number"
                      min="1"
                      placeholder="Custom ₹"
                      value={donateCustom}
                      onChange={(e) => {
                        setDonateCustom(e.target.value);
                        setDonateAmount(null);
                      }}
                      className="pac-input"
                      style={{ ...styles.input, width: 110, padding: "8px 10px" }}
                    />
                  </div>
                  <button
                    type="button"
                    className="pac-btn"
                    style={{ ...styles.primaryBtn, width: "100%", background: "linear-gradient(135deg, #F0AE1E, #FF8A5B)" }}
                    onClick={submitDonation}
                    disabled={!finalDonateAmount}
                  >
                    💛 Donate {finalDonateAmount ? `₹${finalDonateAmount}` : ""}
                  </button>
                </>
              ) : (
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 34 }}>🎉💛</div>
                  <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#A8760A", fontSize: 17, margin: "6px 0" }}>
                    Thank you for ₹{finalDonateAmount}!
                  </div>
                  <div style={{ color: "#5B5B68", fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Your kindness keeps tails wagging.</div>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={donateAgain}>Donate Again</button>
                </div>
              )}
            </div>
          </>
        )}

        {view === "quiz" && (
          <>
            <div style={{ marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>🧭</span>
                <span style={styles.h1Text}>Find Your Match</span>
              </h1>
              <p style={styles.subtitle}>
                {quizResult ? "Here's what fits your lifestyle" : "Tell us about your home and lifestyle"}
              </p>
            </div>

            {!quizResult ? (
              <form onSubmit={submitQuiz} className="pac-panel" style={styles.formPanel}>
                {QUIZ_QUESTIONS.map((q) => (
                  <div key={q.key} style={{ marginBottom: 18 }}>
                    <label style={{ ...styles.label, marginTop: 0 }}>{q.label}</label>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className="pac-radio-pill"
                          style={{
                            ...styles.radioPill,
                            flex: "none",
                            background: quizAnswers[q.key] === opt ? "#3457D5" : "#fff",
                            color: quizAnswers[q.key] === opt ? "#fff" : "#4A4A55",
                            borderColor: "#3457D5",
                          }}
                        >
                          <input
                            type="radio"
                            name={q.key}
                            value={opt}
                            checked={quizAnswers[q.key] === opt}
                            onChange={() => setQuizAnswer(q.key, opt)}
                            style={{ display: "none" }}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                  <button type="submit" className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #3457D5, #6C5CE7)" }} disabled={!allAnswered}>
                    🔎 See My Match
                  </button>
                  <button type="button" className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>Cancel</button>
                </div>
              </form>
            ) : (
              <div className="pac-panel" style={{ ...styles.card, borderColor: CATEGORY_INFO[quizResult.category].color }}>
                <div style={{ ...styles.cardEmojiWrap, background: CATEGORY_INFO[quizResult.category].color + "22" }}>
                  <span style={{ fontSize: 52 }}>{CATEGORY_INFO[quizResult.category].emoji}</span>
                </div>
                <h2 style={{ ...styles.cardName, color: CATEGORY_INFO[quizResult.category].color }}>{quizResult.category}</h2>
                <p style={styles.cardDesc}>
                  Based on your answers, a {quizResult.category.toLowerCase()} looks like a great fit for your lifestyle.
                </p>
                {quizResult.ownsFarm && (
                  <div style={{ ...styles.badge, background: "#F1E7DA", color: "#9C6B3E", display: "inline-block", marginTop: 10 }}>
                    🐄 Farm detected — Cow adoption unlocked!
                  </div>
                )}
                <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={styles.primaryBtn} onClick={() => openCategory(quizResult.category)}>
                    {CATEGORY_INFO[quizResult.category].emoji} Meet {quizResult.category}s
                  </button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={retakeQuiz}>🔄 Retake Quiz</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
                </div>
              </div>
            )}
          </>
        )}

        {view === "swipe" && (
          <>
            <div style={{ marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>{CATEGORY_INFO[category]?.emoji}</span>
                <span style={styles.h1Text}>{category}s</span>
              </h1>
              <p style={styles.subtitle}>
                {stage === "swiping" && "Swipe right to adopt, left to pass"}
                {stage === "form" && `Great choice! Tell us more about ${selectedPet?.name}`}
                {stage === "done" && "Adoption card created 🎉"}
                {stage === "empty" && "That's everyone in this category"}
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
                    <button className="swipe-btn" style={styles.deleteBtn} onClick={deleteCurrentPet} aria-label="Delete">🗑️ Delete</button>
                    <button className="swipe-btn" style={styles.likeBtn} onClick={() => finishSwipe("right")} aria-label="Adopt">💚</button>
                  </div>
                )}
              </div>
            )}

            {stage === "empty" && (
              <div className="pac-panel" style={styles.emptyPanel}>
                <div style={{ fontSize: 52, marginBottom: 10 }}>🐾✨</div>
                <p style={{ fontWeight: 700, color: "#4A4A55", marginBottom: 18 }}>
                  You've seen every {category?.toLowerCase()} today. Check back later, browse again, or pick another category!
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={styles.primaryBtn} onClick={reshuffle}>🔄 See {category}s Again</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🐾 Other Categories</button>
                </div>
              </div>
            )}

            {stage === "form" && selectedPet && (
              <form onSubmit={handleSubmit} className="pac-panel" style={styles.formPanel}>
                <div style={styles.matchBanner}>
                  <span style={{ fontSize: 34 }}>{selectedPet.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 800, color: "#28A25A" }}>It's a match!</div>
                    <div style={{ fontSize: 13, color: "#5B5B68" }}>Fill in a few details to complete the adoption card</div>
                  </div>
                </div>

                <label style={styles.label}>Pet Name</label>
                <input className="pac-input" style={styles.input} type="text" value={form.name} onChange={handleChange("name")} />

                <label style={styles.label}>Pet ID / Code</label>
                <input className="pac-input" style={styles.input} type="text" value={form.petId} onChange={handleChange("petId")} disabled />

                <label style={styles.label}>Category</label>
                <input className="pac-input" style={{ ...styles.input, background: "#F4F2FB", color: "#5B5B68" }} type="text" value={selectedPet.category} disabled />

                <label style={styles.label}>Pickup Status</label>
                <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
                  {["Ready for pickup", "Pending review"].map((s) => (
                    <label
                      key={s}
                      className="pac-radio-pill"
                      style={{
                        ...styles.radioPill,
                        background: form.status === s ? (s === "Ready for pickup" ? "#3FC97C" : "#FF5E5E") : "#fff",
                        color: form.status === s ? "#fff" : "#4A4A55",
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
                  <button
                    type="button"
                    className="pac-btn"
                    style={styles.secondaryBtn}
                    onClick={() => setStage(deck.length ? "swiping" : "empty")}
                  >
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
                <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #28A25A, #3FC97C)" }} onClick={openDelivery}>📍 Get {selectedPet.name} Home</button>
                  <button className="pac-btn" style={styles.primaryBtn} onClick={() => openShop(selectedPet.category)}>🛍️ Shop for {selectedPet.category} Supplies</button>
                  <button className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #3457D5, #6C5CE7)" }} onClick={openDressUp}>🎨 Dress Up {selectedPet.name}</button>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={burstConfetti}>🐾 Celebrate</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={meetAnother}>👉 Keep Swiping</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
                </div>
              </div>
            )}
          </>
        )}

        {view === "list-pet" && (
          <>
            <div style={{ marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>➕</span>
                <span style={styles.h1Text}>List a Pet</span>
              </h1>
              <p style={styles.subtitle}>Help this animal find its people</p>
            </div>

            {!listedConfirm ? (
              <form onSubmit={submitNewPet} className="pac-panel" style={styles.formPanel}>
                <label style={styles.label}>Pet Name</label>
                <input className="pac-input" style={styles.input} type="text" placeholder="e.g. Coco" value={newPet.name} onChange={handleNewPetChange("name")} />

                <label style={styles.label}>Category</label>
                <select className="pac-select" style={styles.input} value={newPet.category} onChange={handleNewPetChange("category")}>
                  {Object.keys(CATEGORY_INFO).map((c) => (
                    <option key={c} value={c}>{CATEGORY_INFO[c].emoji} {c}{CATEGORY_INFO[c].requiresFarm ? " (farm only)" : ""}</option>
                  ))}
                </select>

                <label style={styles.label}>Age</label>
                <input className="pac-input" style={styles.input} type="text" placeholder="e.g. 1 yr" value={newPet.age} onChange={handleNewPetChange("age")} />

                <label style={styles.label}>Description</label>
                <textarea className="pac-textarea" style={{ ...styles.input, minHeight: 90, resize: "vertical" }} placeholder="Tell adopters about this pet..." value={newPet.description} onChange={handleNewPetChange("description")} />

                {newPetError && <div className="pac-error" style={styles.error}>{newPetError}</div>}

                <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                  <button type="submit" className="pac-btn" style={styles.primaryBtn}>📋 List This Pet</button>
                  <button type="button" className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>Cancel</button>
                </div>
              </form>
            ) : (
              <div className="pac-panel" style={styles.emptyPanel}>
                <div style={{ fontSize: 52, marginBottom: 10 }}>🎉🐾</div>
                <p style={{ fontWeight: 800, color: "#28A25A", fontSize: 18, marginBottom: 6 }}>{newPet.name} is listed for adoption!</p>
                <p style={{ color: "#5B5B68", fontSize: 14, marginBottom: 18 }}>They'll now show up in the {newPet.category} swipe deck.</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={styles.primaryBtn} onClick={() => openCategory(newPet.category)}>{CATEGORY_INFO[newPet.category].emoji} View {newPet.category}s</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={listAnother}>➕ List Another</button>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
                </div>
              </div>
            )}
          </>
        )}

        {view === "shop" && shopCategory && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
              {cartCount > 0 && (
                <span key={cartCount} className="cart-badge" style={styles.cartBadge}>🛒 {cartCount} · ₹{cartTotal}</span>
              )}
            </div>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>🛍️</span>
                <span style={styles.h1Text}>{shopCategory} Shop</span>
              </h1>
              <p style={styles.subtitle}>
                {shopTab === "supplies" ? `Everything your new ${shopCategory.toLowerCase()} will need` : "Pick outfits to dress them up with"}
              </p>
            </div>

            {!checkedOut ? (
              <>
                <div style={styles.shopTabs}>
                  <button
                    type="button"
                    className="pac-btn"
                    style={{ ...styles.shopTabBtn, background: shopTab === "supplies" ? CATEGORY_INFO[shopCategory].color : "#fff", color: shopTab === "supplies" ? "#fff" : "#4A4A55" }}
                    onClick={() => setShopTab("supplies")}
                  >
                    🛒 Supplies
                  </button>
                  <button
                    type="button"
                    className="pac-btn"
                    style={{ ...styles.shopTabBtn, background: shopTab === "accessories" ? "#3457D5" : "#fff", color: shopTab === "accessories" ? "#fff" : "#4A4A55" }}
                    onClick={() => setShopTab("accessories")}
                  >
                    🎨 Dress-Up
                  </button>
                </div>

                <div style={styles.shopGrid}>
                  {(shopTab === "supplies" ? SHOP_PRODUCTS[shopCategory] : ACCESSORIES).map((product) => {
                    const inCart = cart[product.name];
                    const already = product.type === "accessory" && ownedAccessories.includes(product.id);
                    return (
                      <div key={product.name} className="product-card pac-panel" style={styles.productCard}>
                        <div style={{ fontSize: 38, marginBottom: 6 }}>{product.emoji}</div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#3D3D47", marginBottom: 2 }}>{product.name}</div>
                        {product.type === "accessory" && (
                          <div style={{ fontSize: 11, fontWeight: 700, color: "#3457D5", marginBottom: 4 }}>{SLOT_LABELS[product.slot]}</div>
                        )}
                        <div style={{ fontWeight: 800, color: CATEGORY_INFO[shopCategory].color, marginBottom: 10 }}>₹{product.price}</div>
                        <button className="pac-btn" style={styles.addCartBtn} onClick={() => addToCart(product)} disabled={already && !inCart}>
                          {inCart ? `✓ Added (${inCart.qty})` : already ? "✓ Owned" : "＋ Add to Cart"}
                        </button>
                      </div>
                    );
                  })}
                </div>
                <div style={{ textAlign: "center", marginTop: 22 }}>
                  <button
                    className="pac-btn"
                    style={{ ...styles.primaryBtn, opacity: cartCount ? 1 : 0.5, cursor: cartCount ? "pointer" : "default" }}
                    onClick={checkout}
                  >
                    ✅ Checkout {cartCount > 0 ? `· ₹${cartTotal}` : ""}
                  </button>
                </div>
              </>
            ) : (
              <div className="pac-panel" style={styles.emptyPanel}>
                <div style={{ fontSize: 52, marginBottom: 10 }}>📦🎉</div>
                <p style={{ fontWeight: 800, color: "#28A25A", fontSize: 18, marginBottom: 6 }}>Order placed!</p>
                <p style={{ color: "#5B5B68", fontSize: 14, marginBottom: 18 }}>₹{cartTotal} worth of goodies is on its way for your new {shopCategory.toLowerCase()}.</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {cartAccessoryIds.length > 0 && selectedPet && (
                    <button className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #3457D5, #6C5CE7)" }} onClick={openDressUp}>
                      🎨 Dress Up {selectedPet.name}
                    </button>
                  )}
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Back to Categories</button>
                </div>
              </div>
            )}
          </>
        )}

        {view === "dress-up" && selectedPet && (
          <>
            <div style={{ marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>🎨</span>
                <span style={styles.h1Text}>Dress Up {selectedPet.name}</span>
              </h1>
              <p style={styles.subtitle}>Tap an item to try it on, tap again to take it off</p>
            </div>

            <div className="pac-panel" style={{ ...styles.card, borderColor: CATEGORY_INFO[selectedPet.category].color, padding: "28px 20px" }}>
              <div style={{ ...styles.avatarStage, borderColor: CATEGORY_INFO[selectedPet.category].color, background: CATEGORY_INFO[selectedPet.category].color + "18" }}>
                {equipped.back && (
                  <span style={{ ...styles.wornBack, fontSize: 58 }}>{getAccessory(equipped.back)?.emoji}</span>
                )}
                <span style={styles.wornBase}>{selectedPet.emoji}</span>
                {equipped.hat && (
                  <span style={{ ...styles.wornHat, fontSize: 52 }}>{getAccessory(equipped.hat)?.emoji}</span>
                )}
                {equipped.eyes && (
                  <span style={{ ...styles.wornEyes, fontSize: 32 }}>{getAccessory(equipped.eyes)?.emoji}</span>
                )}
                {equipped.neck && (
                  <span style={{ ...styles.wornNeck, fontSize: 30 }}>{getAccessory(equipped.neck)?.emoji}</span>
                )}
              </div>
              <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: 20, color: CATEGORY_INFO[selectedPet.category].color, marginTop: 6 }}>
                {selectedPet.name}
              </div>

              {ownedAccessories.length === 0 ? (
                <div style={{ marginTop: 18 }}>
                  <p style={{ color: "#5B5B68", fontSize: 14, marginBottom: 14 }}>
                    No outfits yet — grab a hat, shades, or a cape from the Dress-Up shop.
                  </p>
                  <button className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #3457D5, #6C5CE7)" }} onClick={() => openShop(selectedPet.category, "accessories")}>
                    🎒 Shop Accessories
                  </button>
                </div>
              ) : (
                <div style={{ marginTop: 20, textAlign: "left" }}>
                  {Object.keys(SLOT_LABELS)
                    .filter((slot) => ownedAccessories.some((id) => getAccessory(id)?.slot === slot))
                    .map((slot) => (
                      <div key={slot} style={{ marginBottom: 16 }}>
                        <label style={{ ...styles.label, marginTop: 0 }}>{SLOT_LABELS[slot]}</label>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                          {ownedAccessories
                            .map((id) => getAccessory(id))
                            .filter((a) => a && a.slot === slot)
                            .map((a) => (
                              <button
                                key={a.id}
                                type="button"
                                className="pac-radio-pill"
                                style={{
                                  ...styles.radioPill,
                                  flex: "none",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                  background: equipped[slot] === a.id ? "#3457D5" : "#fff",
                                  color: equipped[slot] === a.id ? "#fff" : "#4A4A55",
                                  borderColor: "#3457D5",
                                }}
                                onClick={() => toggleAccessory(a)}
                              >
                                <span style={{ fontSize: 18 }}>{a.emoji}</span> {a.name}
                              </button>
                            ))}
                        </div>
                      </div>
                    ))}
                  <button className="pac-btn" style={{ ...styles.secondaryBtn, width: "100%", marginTop: 4 }} onClick={() => openShop(selectedPet.category, "accessories")}>
                    🎒 Shop More Accessories
                  </button>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
            </div>
          </>
        )}

        {view === "delivery" && selectedPet && (
          <>
            <div style={{ marginBottom: 14 }}>
              <span className="back-link" style={styles.backLink} onClick={backToCategories}>← All categories</span>
            </div>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <h1 style={styles.h1}>
                <span className="pac-title" style={{ display: "inline-block" }}>📍</span>
                <span style={styles.h1Text}>Get {selectedPet.name} Home</span>
              </h1>
              <p style={styles.subtitle}>
                {!deliveryConfirmed ? "Share your location to see distance & delivery options" : deliveryChoice === "delivery" ? "Your delivery is on the way" : "Pickup confirmed"}
              </p>
            </div>

            {!deliveryConfirmed && (
              <>
                <div className="pac-panel" style={styles.centerCard}>
                  <span style={{ fontSize: 30 }}>🏢</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#28A25A", fontSize: 16 }}>{ADOPTION_CENTER.name}</div>
                    <div style={{ color: "#5B5B68", fontSize: 13, fontWeight: 600 }}>{ADOPTION_CENTER.address}</div>
                    <div style={{ color: "#8A8A96", fontSize: 12, fontWeight: 600, marginTop: 2 }}>🕒 {ADOPTION_CENTER.hours}</div>
                  </div>
                </div>

                <div className="pac-panel" style={styles.formPanel}>
                  {locStatus !== "granted" ? (
                    <div style={{ textAlign: "center" }}>
                      <div className="radar-dot" style={{ fontSize: 40, color: "#3457D5", display: "inline-block", marginBottom: 8 }}>📡</div>
                      <p style={{ color: "#4A4A55", fontSize: 14, fontWeight: 600, marginBottom: 14 }}>
                        Share your location so we can calculate the distance from the center and set up live tracking.
                      </p>
                      <button className="pac-btn" style={{ ...styles.primaryBtn, background: "linear-gradient(135deg, #3457D5, #6C5CE7)", width: "100%" }} onClick={locateMe} disabled={locStatus === "locating"}>
                        {locStatus === "locating" ? "📡 Locating…" : "📍 Share My Location"}
                      </button>
                      {locError && <div className="pac-error" style={{ ...styles.error, marginTop: 12 }}>{locError}</div>}
                      <div style={{ marginTop: 14 }}>
                        <span
                          style={{ color: "#6C5CE7", fontWeight: 700, fontSize: 13, textDecoration: "underline", cursor: "pointer" }}
                          onClick={() => setDeliveryChoice("pickup")}
                        >
                          Skip — I'll pick up in person
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: 22 }}>✅</span>
                        <div style={{ fontWeight: 800, color: "#28A25A", fontSize: 15 }}>Location shared</div>
                      </div>
                      <div style={{ color: "#5B5B68", fontSize: 13.5, fontWeight: 600, marginBottom: 4 }}>
                        You're about <strong>{distance.toFixed(1)} km</strong> from {ADOPTION_CENTER.name}.
                      </div>
                      <div style={{ color: "#8A8A96", fontSize: 12.5, fontWeight: 600 }}>
                        Estimated delivery time: ~{etaMinutes} min
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ marginTop: 4, marginBottom: 4 }}>
                  <label style={{ ...styles.label, marginTop: 8 }}>How would you like to bring {selectedPet.name} home?</label>
                </div>
                <div style={styles.deliveryGrid}>
                  <div
                    className="delivery-option pac-panel"
                    style={{ ...styles.deliveryOption, borderColor: deliveryChoice === "delivery" ? "#3457D5" : "#E7E3F5", background: deliveryChoice === "delivery" ? "#F1EFFF" : "#fff" }}
                    onClick={() => setDeliveryChoice("delivery")}
                  >
                    <div style={{ fontSize: 34 }}>🚚</div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#3457D5", fontSize: 15, marginTop: 6 }}>Home Delivery</div>
                    <div style={{ color: "#5B5B68", fontSize: 12.5, fontWeight: 600, marginTop: 4 }}>With live tracking, right to your door</div>
                  </div>
                  <div
                    className="delivery-option pac-panel"
                    style={{ ...styles.deliveryOption, borderColor: deliveryChoice === "pickup" ? "#28A25A" : "#E7E3F5", background: deliveryChoice === "pickup" ? "#E4FBEE" : "#fff" }}
                    onClick={() => setDeliveryChoice("pickup")}
                  >
                    <div style={{ fontSize: 34 }}>🏠</div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, color: "#28A25A", fontSize: 15, marginTop: 6 }}>Pick Up Myself</div>
                    <div style={{ color: "#5B5B68", fontSize: 12.5, fontWeight: 600, marginTop: 4 }}>Visit the center whenever suits you</div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 18, justifyContent: "center", flexWrap: "wrap" }}>
                  <button
                    className="pac-btn"
                    style={{ ...styles.primaryBtn, opacity: deliveryChoice ? 1 : 0.5, cursor: deliveryChoice ? "pointer" : "default" }}
                    onClick={confirmDelivery}
                    disabled={!deliveryChoice}
                  >
                    {deliveryChoice === "delivery" ? "🚚 Confirm Delivery" : "✅ Confirm Pickup"}
                  </button>
                  <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                    <button type="button" className="pac-btn" style={styles.secondaryBtn}>🗺️ Get Directions</button>
                  </a>
                </div>
              </>
            )}

            {deliveryConfirmed && deliveryChoice === "pickup" && (
              <div className="pac-panel" style={styles.emptyPanel}>
                <div style={{ fontSize: 52, marginBottom: 10 }}>🏠🐾</div>
                <p style={{ fontWeight: 800, color: "#28A25A", fontSize: 18, marginBottom: 6 }}>Pickup confirmed!</p>
                <p style={{ color: "#5B5B68", fontSize: 14, marginBottom: 4 }}>{ADOPTION_CENTER.name}</p>
                <p style={{ color: "#8A8A96", fontSize: 13, marginBottom: 18 }}>{ADOPTION_CENTER.address} · {ADOPTION_CENTER.hours}</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  <a href={mapsUrl} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                    <button type="button" className="pac-btn" style={styles.primaryBtn}>🗺️ Get Directions</button>
                  </a>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
                </div>
              </div>
            )}

            {deliveryConfirmed && deliveryChoice === "delivery" && (
              <div className="pac-panel" style={styles.formPanel}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <span style={{ fontSize: 28 }}>{trackingProgress >= 100 ? "🎉" : "🚚"}</span>
                  <div>
                    <div style={{ fontWeight: 800, color: "#3457D5", fontSize: 16 }}>
                      {trackingProgress >= 100 ? `${selectedPet.name} has arrived!` : `${selectedPet.name} is on the way`}
                    </div>
                    <div style={{ color: "#5B5B68", fontSize: 12.5, fontWeight: 600 }}>
                      {trackingProgress >= 100 ? "Delivered safely to your door" : `Live tracking · ${distance ? distance.toFixed(1) : "—"} km route`}
                    </div>
                  </div>
                </div>

                <div style={styles.trackRoad}>
                  <span style={{ position: "absolute", left: "4%", fontSize: 20 }}>🏢</span>
                  <span style={{ position: "absolute", right: "4%", fontSize: 20 }}>🏠</span>
                  <div style={{ ...styles.trackFill, width: `${trackingProgress}%` }} />
                  <span style={{ ...styles.trackTruck, left: `calc(${Math.min(trackingProgress, 96)}% - 10px)` }}>🚚</span>
                </div>
                <div style={{ textAlign: "center", color: "#5B5B68", fontSize: 13, fontWeight: 700, marginTop: 10 }}>
                  {trackingProgress}% of the way there {trackingProgress < 100 ? `· ETA ~${Math.max(1, Math.round((etaMinutes || 20) * (1 - trackingProgress / 100)))} min` : ""}
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "center", flexWrap: "wrap" }}>
                  <button className="pac-btn" style={styles.secondaryBtn} onClick={backToCategories}>🏠 Categories</button>
                </div>
              </div>
            )}
          </>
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
  page: { minHeight: "100vh", width: "100%", position: "relative", overflow: "hidden", fontFamily: "'Quicksand', sans-serif", background: "linear-gradient(120deg, #FFE8D6, #FFF2E0, #E9F9F2, #EDEBFC)", backgroundSize: "300% 300%", animation: "bgShift 12s ease infinite", padding: "40px 16px" },
  content: { position: "relative", zIndex: 2, maxWidth: 460, margin: "0 auto" },
  h1: { display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: "clamp(28px, 6vw, 38px)", margin: 0, lineHeight: 1.4, paddingTop: 6, paddingBottom: 4 },
  h1Text: {
    fontFamily: "'Fredoka', 'Baloo 2', cursive",
    fontWeight: 700,
    letterSpacing: "0.5px",
    lineHeight: 1.35,
    paddingTop: 4,
    paddingBottom: 6,
    display: "inline-block",
    background: "linear-gradient(120deg, #6C5CE7, #FF6FA5 55%, #F0AE1E)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    filter: "drop-shadow(1px 2px 0 rgba(240,174,30,0.3))",
  },
  subtitle: { marginTop: 6, color: "#5B5B68", fontWeight: 600, minHeight: 20 },
  backLink: { color: "#6C5CE7", fontWeight: 700, fontSize: 14, display: "inline-block" },
  catGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 },
  catCard: { background: "rgba(255,255,255,0.92)", border: "3px solid", borderRadius: 24, padding: "22px 14px", textAlign: "center", boxShadow: "0 12px 26px rgba(108,92,231,0.14)" },
  catEmojiWrap: { width: 76, height: 76, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" },
  matchRibbon: { position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, #3457D5, #6C5CE7)", color: "#fff", fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: 11.5, padding: "4px 12px", borderRadius: 999, boxShadow: "0 6px 14px rgba(52,87,213,0.35)", whiteSpace: "nowrap" },
  lockBadge: { position: "absolute", top: 10, right: 12, fontSize: 16 },
  listCta: { display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.92)", border: "2px dashed #B983FF", borderRadius: 22, padding: "18px 20px", marginTop: 18 },
  matchCta: { display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.92)", border: "2px solid #3457D5", borderRadius: 22, padding: "18px 20px", marginBottom: 18 },
  lockNotice: { background: "#FFF6E5", border: "2px solid #F0AE1E", borderRadius: 16, padding: "12px 16px", fontSize: 13.5, fontWeight: 600, color: "#7A5A00", marginBottom: 16 },
  donateCard: { background: "rgba(255,255,255,0.92)", border: "3px solid #F0AE1E", borderRadius: 22, padding: "20px", marginTop: 16 },
  amountPill: { border: "2px solid", borderRadius: 999, padding: "8px 14px", fontWeight: 700, fontSize: 14, color: "#A8760A" },
  deckWrap: { position: "relative", height: 460, userSelect: "none" },
  swipeCard: { position: "absolute", inset: 0, background: "rgba(255,255,255,0.96)", borderRadius: 30, border: "3px solid #F0AE1E", boxShadow: "0 20px 44px rgba(108,92,231,0.2)", padding: "30px 24px", textAlign: "center", touchAction: "none" },
  swipeEmojiWrap: { width: 130, height: 130, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "10px auto 0" },
  swipeButtons: { display: "flex", justifyContent: "center", gap: 26, marginTop: 18, position: "relative", zIndex: 3 },
  passBtn: { width: 58, height: 58, borderRadius: "50%", border: "none", background: "#fff", boxShadow: "0 8px 18px rgba(255,94,94,0.35)", fontSize: 22, color: "#FF5E5E" },
  likeBtn: { width: 58, height: 58, borderRadius: "50%", border: "none", background: "#fff", boxShadow: "0 8px 18px rgba(63,201,124,0.35)", fontSize: 22 },
  deleteBtn: { width: 58, height: 58, borderRadius: "50%", border: "2px solid #FF5E5E", background: "#FFEAEA", boxShadow: "0 8px 18px rgba(255,94,94,0.15)", fontSize: 14, color: "#FF5E5E", fontWeight: 700 },
  emptyPanel: { background: "rgba(255,255,255,0.92)", borderRadius: 28, border: "3px solid #F0AE1E", padding: "40px 26px", textAlign: "center" },
  formPanel: { background: "rgba(255,255,255,0.92)", backdropFilter: "blur(6px)", border: "3px solid #F0AE1E", borderRadius: 28, padding: "26px 24px", boxShadow: "0 18px 40px rgba(108,92,231,0.18)" },
  matchBanner: { display: "flex", alignItems: "center", gap: 12, background: "#E4FBEE", borderRadius: 16, padding: "10px 14px", marginBottom: 16 },
  label: { display: "block", fontWeight: 700, color: "#3D3D47", marginBottom: 6, marginTop: 14, fontSize: 14 },
  input: { width: "100%", padding: "12px 14px", borderRadius: 14, border: "2px solid #E7E3F5", fontSize: 15, fontFamily: "'Quicksand', sans-serif", fontWeight: 700, color: "#2B2B33", background: "#FCFBFF" },
  radioPill: { flex: 1, textAlign: "center", padding: "10px 12px", borderRadius: 999, border: "2px solid", fontWeight: 700, fontSize: 13.5 },
  error: { background: "#FFEAEA", color: "#E03A3A", padding: "10px 14px", borderRadius: 12, marginTop: 14, fontWeight: 700, fontSize: 13.5 },
  primaryBtn: { flex: 1, background: "linear-gradient(135deg, #FF6FA5, #FF8A5B)", color: "#fff", border: "none", padding: "13px 18px", borderRadius: 16, fontWeight: 800, fontSize: 15, fontFamily: "'Baloo 2', cursive", boxShadow: "0 8px 18px rgba(255,111,165,0.4)" },
  secondaryBtn: { background: "#fff", color: "#6C5CE7", border: "2px solid #E7E3F5", padding: "13px 18px", borderRadius: 16, fontWeight: 800, fontSize: 15, fontFamily: "'Baloo 2', cursive" },
  card: { background: "rgba(255,255,255,0.94)", backdropFilter: "blur(6px)", border: "4px solid", borderRadius: 32, padding: "32px 26px", textAlign: "center", boxShadow: "0 22px 50px rgba(0,0,0,0.14)", position: "relative", overflow: "hidden" },
  cardEmojiWrap: { width: 96, height: 96, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" },
  cardName: { fontFamily: "'Baloo 2', cursive", fontSize: 26, margin: "0 0 12px", lineHeight: 1.3, paddingTop: 2 },
  badgeRow: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 14 },
  badge: { padding: "6px 12px", borderRadius: 999, fontWeight: 700, fontSize: 13 },
  cardDesc: { color: "#4A4A55", fontSize: 15, lineHeight: 1.6, margin: "0 auto", maxWidth: 360 },
  shopTabs: { display: "flex", gap: 10, marginBottom: 16, justifyContent: "center" },
  shopTabBtn: { border: "2px solid #3457D5", borderRadius: 999, padding: "9px 18px", fontWeight: 800, fontSize: 13.5, fontFamily: "'Baloo 2', cursive" },
  avatarStage: { position: "relative", width: 220, height: 220, margin: "0 auto", borderRadius: "50%", border: "4px solid", display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible" },
  wornBase: { fontSize: 108, position: "relative", zIndex: 2, display: "inline-block", filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.15))" },
  wornHat: { position: "absolute", top: "-2%", left: "50%", transform: "translateX(-50%) rotate(-6deg)", zIndex: 4, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.2))" },
  wornEyes: { position: "absolute", top: "36%", left: "50%", transform: "translateX(-50%)", zIndex: 4 },
  wornNeck: { position: "absolute", top: "66%", left: "50%", transform: "translateX(-50%)", zIndex: 4 },
  wornBack: { position: "absolute", top: "52%", left: "76%", transform: "translate(-50%, -50%) rotate(8deg)", zIndex: 1, opacity: 0.95 },
  shopGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 },
  productCard: { background: "rgba(255,255,255,0.94)", border: "2px solid #E7E3F5", borderRadius: 20, padding: "18px 12px", textAlign: "center" },
  addCartBtn: { width: "100%", background: "#F1EFFF", color: "#6C5CE7", border: "none", borderRadius: 12, padding: "8px 10px", fontWeight: 700, fontSize: 13 },
  cartBadge: { background: "#F0AE1E", color: "#4A3600", fontWeight: 800, fontSize: 13, padding: "6px 12px", borderRadius: 999 },
  centerCard: { display: "flex", alignItems: "flex-start", gap: 12, background: "rgba(255,255,255,0.92)", border: "2px solid #3FC97C", borderRadius: 20, padding: "16px 18px", marginBottom: 16 },
  deliveryGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginTop: 10 },
  deliveryOption: { background: "#fff", border: "2.5px solid", borderRadius: 20, padding: "18px 12px", textAlign: "center" },
  trackRoad: { position: "relative", height: 34, background: "#F1EFFF", borderRadius: 999, marginTop: 8, overflow: "visible" },
  trackFill: { position: "absolute", top: 0, left: 0, height: "100%", background: "linear-gradient(90deg, #3457D5, #6C5CE7)", borderRadius: 999, transition: "width 0.7s ease" },
  trackTruck: { position: "absolute", top: "50%", transform: "translateY(-50%)", fontSize: 22, transition: "left 0.7s ease" },
};