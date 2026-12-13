document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcome-screen");
  const welcomeBtn = document.getElementById("welcomeBtn");

  if (welcomeScreen) {
    document.body.classList.add("locked");
  }

  if (welcomeScreen && welcomeBtn) {
    welcomeBtn.addEventListener("click", () => {
      welcomeScreen.classList.add("slide-out");
      setTimeout(() => {
        welcomeScreen.style.display = "none";
        document.body.classList.remove("locked");
      }, 900);
    });
  }

  // Resources pop-up
  const openResourcesBtn = document.getElementById("openResourcesBtn");
  const closeResourcesBtn = document.getElementById("closeResourcesBtn");
  const resourcesModal = document.getElementById("resourcesModal");

  if (openResourcesBtn && resourcesModal) {
    openResourcesBtn.addEventListener("click", (e) => {
      e.preventDefault();
      resourcesModal.hidden = false;
    });
  }

  if (closeResourcesBtn && resourcesModal) {
    closeResourcesBtn.addEventListener("click", () => {
      resourcesModal.hidden = true;
    });
  }

  if (resourcesModal) {
    resourcesModal.addEventListener("click", (e) => {
      if (e.target === resourcesModal) {
        resourcesModal.hidden = true;
      }
    });
  }

  const knowBtn = document.getElementById("knowBtn");
  const knowList = document.getElementById("know-list");
  const facts = ["Hobbies: Gym", "Likes: Music", "Likes: Lifting", "Likes: Boxing"];
  let idx = 0;

  if (knowBtn && knowList) {
    knowBtn.addEventListener("click", () => {
      if (idx < facts.length) {
        knowList.innerHTML += `<li>${facts[idx]}</li>`;
        idx++;
      }
      if (idx >= facts.length) {
        knowBtn.textContent = "That's me";
        knowBtn.disabled = true;
      }
    });
  }
});

// Vue Component 1: Picture Gallery
const { createApp, ref, computed } = Vue;

const GalleryComponent = {
  props: {
    photos: {
      type: Array,
      required: true
    }
  },
  setup(props) {
    const selectedCategory = ref("All");
    const categories = computed(() => {
      const unique = new Set(props.photos.map((p) => p.category));
      return ["All", ...unique];
    });

    const filteredPhotos = computed(() => {
      if (selectedCategory.value === "All") return props.photos;
      return props.photos.filter((p) => p.category === selectedCategory.value);
    });

    return {
      selectedCategory,
      categories,
      filteredPhotos
    };
  },
  template: `
    <section id="gallery" class="block dark">
      <h2 class="outline">Gallery</h2>
      <div class="gallery-filters">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="filter-btn"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
      <div class="gallery">
        <figure v-for="photo in filteredPhotos" :key="photo.src" class="gallery-item">
          <img :src="photo.src" :alt="photo.caption">
          <figcaption>{{ photo.caption }}</figcaption>
        </figure>
      </div>
    </section>
  `
};

const galleryApp = createApp({
  setup() {
    const photos = ref([
      { src: "gym.jpeg", caption: "Me at the gym", category: "Gym" },
      { src: "movie.jpeg", caption: "In the Movies", category: "Lifestyle" },
      { src: "music.jpeg", caption: "Listening to Music", category: "Music" }
    ]);
    return { photos };
  }
});
galleryApp.component("gallery-component", GalleryComponent);
galleryApp.mount("#gallery-app");

// Vue Component 2: Survey / Comments / Guestbook
const GuestbookComponent = {
  setup() {
    const name = ref("");
    const vibeRating = ref("5 - Awesome");
    const favoriteSection = ref("Hobbies");
    const comment = ref("");
    const entries = ref([
      {
        name: "Alex",
        vibeRating: "5 - Awesome",
        favoriteSection: "Hobbies",
        comment: "Clean maroon and beige theme, love the vinyl welcome screen!"
      }
    ]);

    function submitEntry() {
      const trimmedName = name.value.trim();
      const trimmedComment = comment.value.trim();
      if (!trimmedName || !trimmedComment) return;

      entries.value.unshift({
        name: trimmedName,
        vibeRating: vibeRating.value,
        favoriteSection: favoriteSection.value,
        comment: trimmedComment
      });

      name.value = "";
      comment.value = "";
    }

    return {
      name,
      vibeRating,
      favoriteSection,
      comment,
      entries,
      submitEntry
    };
  },
  template: `
    <section id="guestbook" class="block light">
      <h2 class="outline">Guestbook & Survey</h2>
      <div class="guestbook-grid">
        <form class="guestbook-form" @submit.prevent="submitEntry">
          <label>
            Name
            <input type="text" v-model="name" placeholder="Your name" required>
          </label>

          <label>
            Site Vibe Rating
            <select v-model="vibeRating">
              <option>5 - Awesome</option>
              <option>4 - Cool</option>
              <option>3 - Good</option>
            </select>
          </label>

          <label>
            Favorite Part
            <select v-model="favoriteSection">
              <option>Welcome Screen</option>
              <option>About Me</option>
              <option>Hobbies</option>
              <option>Gallery</option>
            </select>
          </label>

          <label>
            Comment / Message
            <textarea rows="3" v-model="comment" placeholder="Leave a note or feedback..." required></textarea>
          </label>

          <button type="submit" class="guestbook-submit">Post Entry</button>
        </form>

        <div class="guestbook-entries">
          <h3>Recent Entries ({{ entries.length }})</h3>
          <article v-for="(entry, i) in entries" :key="i" class="guestbook-card">
            <div class="guestbook-meta">
              <strong>{{ entry.name }}</strong>
              <span>{{ entry.vibeRating }} · {{ entry.favoriteSection }}</span>
            </div>
            <p>{{ entry.comment }}</p>
          </article>
        </div>
      </div>
    </section>
  `
};

const guestbookApp = createApp({});
guestbookApp.component("guestbook-component", GuestbookComponent);
guestbookApp.mount("#guestbook-app");