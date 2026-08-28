const activities = [
  { name: "Playlist Walk", category: "chill", icon: "🎧", color: "#efc458", description: "Put on your best songs and let comfortable steps make the neighborhood feel like yours.", step: "Play one song and walk until it ends.", tags: ["calm", "low-energy", "outside", "style-first", "cushioned", "solo"] },
  { name: "Hallway Lap", category: "school", icon: "🚪", color: "#8cb9cc", description: "For walking between classes, finding friends, and still looking fresh by the last bell.", step: "Take the longer hallway route once.", tags: ["five-minute", "indoors", "school", "low-energy", "cushioned"] },
  { name: "Snack Run", category: "social", icon: "🍟", color: "#e7a6a1", description: "Quick trip, good fit, soft landing. The mission is snacks, not speed.", step: "Walk to the closest snack spot.", tags: ["five-minute", "with-friends", "outside", "style-first"] },
  { name: "Light Jog", category: "active", icon: "🏃", color: "#e55b2d", description: "A few easy blocks when you feel like moving more than usual.", step: "Jog for one block, then walk.", tags: ["active", "outside", "high-energy", "cushioned"] },
  { name: "Bus Stop Stand", category: "school", icon: "🚏", color: "#dfe9dc", description: "Because standing around can still make your feet tired.", step: "Shift your weight and stretch one calf.", tags: ["low-energy", "outside", "school", "cushioned", "five-minute"] },
  { name: "Mall Wandering", category: "social", icon: "🛍️", color: "#efc458", description: "Window shop, sit, walk, repeat. A long day disguised as doing nothing.", step: "Walk one floor before stopping.", tags: ["with-friends", "indoors", "style-first", "cushioned", "calm"] },
  { name: "After-School Hangout", category: "social", icon: "🧃", color: "#8cb9cc", description: "Shoes that work for sitting on steps, walking to the park, and taking pictures.", step: "Text one friend and meet nearby.", tags: ["with-friends", "school", "style-first", "low-energy"] },
  { name: "Desk-to-Door Dash", category: "active", icon: "⏰", color: "#e55b2d", description: "When you are late, but your shoes are ready before you are.", step: "Stand up and grab what is by the door.", tags: ["five-minute", "high-energy", "indoors", "school"] },
  { name: "Dog Walk", category: "chill", icon: "🐾", color: "#dfe9dc", description: "An easy loop outside with cushioned steps and no pressure to go far.", step: "Walk to the corner and back.", tags: ["calm", "low-energy", "outside", "cushioned"] },
  { name: "Library Browse", category: "school", icon: "📚", color: "#e7a6a1", description: "Quiet aisles, comfy soles, and a fit that still feels like you.", step: "Browse one shelf you usually skip.", tags: ["calm", "indoors", "school", "low-energy"] },
  { name: "Coffee Shop Study", category: "school", icon: "☕", color: "#efc458", description: "Mostly sitting, a little walking, still worth wearing your best pair.", step: "Walk to refill water or stretch.", tags: ["calm", "indoors", "school", "style-first", "low-energy"] },
  { name: "Weekend Errands", category: "chill", icon: "🧺", color: "#8cb9cc", description: "Grocery aisles, checkout lines, and carrying bags without sore feet.", step: "Park or stop one row farther away.", tags: ["cushioned", "indoors", "outside", "calm"] },
  { name: "Stretch Break", category: "active", icon: "🧘", color: "#e55b2d", description: "A tiny reset for your body between homework, scrolling, and everything else.", step: "Stretch your shoulders for 30 seconds.", tags: ["five-minute", "indoors", "calm", "low-energy"] },
  { name: "Bike to a Friend's", category: "active", icon: "🚲", color: "#dfe9dc", description: "Casual wheels, comfortable shoes, and somewhere better to be.", step: "Ride around the block once.", tags: ["outside", "with-friends", "active", "high-energy"] },
  { name: "Picnic Walk", category: "social", icon: "🧺", color: "#e7a6a1", description: "Soft grass, sidewalks, blankets, and shoes that match the photos.", step: "Pick one nearby patch of grass.", tags: ["with-friends", "outside", "calm", "style-first"] },
  { name: "Stair Climb", category: "active", icon: "🪜", color: "#efc458", description: "For taking the stairs when the elevator is packed or you just feel like it.", step: "Take one flight, then decide again.", tags: ["five-minute", "indoors", "active", "high-energy"] },
  { name: "Gaming Break Pace", category: "chill", icon: "🎮", color: "#8cb9cc", description: "Walk around the room, reset your brain, and come back more comfortable.", step: "Walk a room lap between rounds.", tags: ["five-minute", "indoors", "low-energy", "calm"] },
  { name: "School Assembly", category: "school", icon: "🎤", color: "#e55b2d", description: "A lot of standing, a lot of waiting, a good reason for cushioned shoes.", step: "Stand tall and roll your ankles once.", tags: ["indoors", "school", "cushioned", "low-energy"] },
  { name: "Photo Fit Check", category: "social", icon: "📸", color: "#dfe9dc", description: "The move is taking the mirror picture before you leave.", step: "Take one photo before heading out.", tags: ["five-minute", "indoors", "style-first", "with-friends"] },
  { name: "Park Loop", category: "active", icon: "🌳", color: "#e7a6a1", description: "A calm lap around the park counts, even if you stop for a bench.", step: "Walk to the first bench you see.", tags: ["outside", "calm", "cushioned", "low-energy"] },
  { name: "Museum Day", category: "chill", icon: "🖼️", color: "#efc458", description: "Slow walking all afternoon is still a serious shoe test.", step: "Visit one room without rushing.", tags: ["indoors", "calm", "cushioned", "style-first"] },
  { name: "Concert Line", category: "social", icon: "🎟️", color: "#8cb9cc", description: "Standing before the show is easier when your shoes are doing their part.", step: "Stretch one foot while you wait.", tags: ["with-friends", "outside", "cushioned", "style-first"] },
  { name: "Room Clean Sprint", category: "active", icon: "🧹", color: "#e55b2d", description: "Laundry piles, quick steps, and the sudden motivation to fix everything.", step: "Clear one small surface first.", tags: ["five-minute", "indoors", "high-energy", "active"] },
  { name: "Art Class Shuffle", category: "school", icon: "🎨", color: "#dfe9dc", description: "Move from table to sink to supplies without thinking about your feet.", step: "Stand up and grab one supply.", tags: ["indoors", "school", "calm", "style-first"] },
  { name: "Rainy-Day Sidewalk", category: "chill", icon: "☔", color: "#e7a6a1", description: "For the gloomy walk where the shoes are the best part of the outfit.", step: "Walk to the nearest covered spot.", tags: ["outside", "calm", "style-first", "low-energy"] },
  { name: "Casual Running", category: "active", icon: "👟", color: "#efc458", description: "No race. No stopwatch. Just moving because it feels good today.", step: "Run for 60 seconds, then slow down.", tags: ["outside", "active", "high-energy", "cushioned"] },
  { name: "Lunch Table Tour", category: "school", icon: "🥪", color: "#8cb9cc", description: "From table to table until you find the right people and the right seat.", step: "Say hi at one table before sitting.", tags: ["school", "indoors", "with-friends", "five-minute"] },
  { name: "City Exploring", category: "social", icon: "🏙️", color: "#e55b2d", description: "Blocks turn into miles when the outfit works and your feet still feel fine.", step: "Pick one storefront and walk there.", tags: ["outside", "with-friends", "style-first", "cushioned"] },
  { name: "Chore Circuit", category: "chill", icon: "🧽", color: "#dfe9dc", description: "Trash, dishes, folding, repeat. Everyday motion deserves everyday comfort.", step: "Do one chore before sitting back down.", tags: ["indoors", "low-energy", "five-minute", "cushioned"] },
  { name: "Warm-Up Stretch", category: "active", icon: "🤸", color: "#e7a6a1", description: "For the days when the whole workout is just starting gently.", step: "Reach toward your toes for 20 seconds.", tags: ["indoors", "active", "calm", "five-minute"] }
];

const grid = document.querySelector("#activity-grid");
const filterButtons = document.querySelectorAll(".filter-button, .guide-card");
const resultCount = document.querySelector("#result-count");

const filterLabels = {
  all: "all moves",
  cushioned: "comfort-first moves",
  calm: "calm mood moves",
  "five-minute": "quick moves",
  "low-energy": "low-energy moves",
  indoors: "inside-friendly moves",
  "style-first": "fit-check moves",
  "with-friends": "social moves"
};

function renderActivities(filter = "all") {
  const visibleActivities = filter === "all"
    ? activities
    : activities.filter((activity) => activity.tags.includes(filter) || activity.category === filter);

  resultCount.textContent = `${visibleActivities.length} ${filterLabels[filter] || "moves"} showing. Pick the one that feels easiest to start.`;

  grid.innerHTML = visibleActivities.map((activity) => `
    <article class="activity-card" data-category="${activity.category}" data-tags="${activity.tags.join(" ")}">
      <div class="activity-visual" style="--card-color: ${activity.color}" aria-hidden="true">${activity.icon}</div>
      <h3>${activity.name}</h3>
      <p>${activity.description}</p>
      <div class="tiny-step"><span>First step</span>${activity.step}</div>
      <div class="activity-tags" aria-label="Activity tags">
        ${activity.tags.slice(0, 3).map((tag) => `<span class="activity-tag">${tag.replace("-", " ")}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(`[data-filter="${button.dataset.filter}"]`).forEach((item) => item.classList.add("active"));
    renderActivities(button.dataset.filter);
  });
});

renderActivities();
