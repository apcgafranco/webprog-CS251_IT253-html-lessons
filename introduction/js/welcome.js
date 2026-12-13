const { createApp, ref, computed, onMounted } = Vue;

const IMG = "img/";

class Student {
  constructor(name, startYear) {
    this.name = name;
    this.startYear = startYear;
  }
  yearsStudying() {
    return new Date().getFullYear() - this.startYear;
  }
}

createApp({
  setup() {
    const showWelcome = ref(true);
    const isSlidingOut = ref(false);

    const welcomeImages = [
      { className: "w-vinyl", src: `${IMG}vinyl.png` },
      { className: "w-cassette", src: `${IMG}cassette.png` },
      { className: "w-dice-pair", src: `${IMG}dice-pair.png` },
      { className: "w-dice", src: `${IMG}dice.png` },
      { className: "w-can", src: `${IMG}can.png` }
    ];

    function enterSite() {
      isSlidingOut.value = true;
      setTimeout(() => {
        showWelcome.value = false;
        isSlidingOut.value = false;
        document.body.classList.remove("locked");
      }, 900);
    }

    onMounted(() => {
      document.body.classList.add("locked");
    });

    // Resources pop-up state
    const resourcesOpen = ref(false);

    const designImageLinks = [
      "https://ph.pinterest.com/pin/1120763057295716008/",
      "https://ph.pinterest.com/pin/709879960070263070/",
      "https://ph.pinterest.com/pin/955607614712571791/",
      "https://ph.pinterest.com/pin/996351117572795738/",
      "https://ph.pinterest.com/pin/1082975041727979998/"
    ];

    const conceptDesignLink = "https://ph.pinterest.com/pin/1131036893955197721/";
    const aiChatLink = "https://share.gemini.google/M9pPNybFyVQm";

    function openResources() {
      resourcesOpen.value = true;
    }

    function closeResources() {
      resourcesOpen.value = false;
    }

    // Profile & "Know more" state
    const profile = ref({
      name: "Gian Franco",
      school: "Asia Pacific College",
      course: "Computer Science",
      startYear: 2024,
      facts: ["Hobbies: Gym", "Likes: Music", "Likes: Lifting", "Likes: Boxing"]
    });

    const shownCount = ref(0);
    const student = new Student(profile.value.name, profile.value.startYear);

    const yearsStudying = computed(() => student.yearsStudying());
    const visibleFacts = computed(() => profile.value.facts.slice(0, shownCount.value));
    const allFactsShown = computed(() => shownCount.value >= profile.value.facts.length);

    function revealNextFact() {
      if (!allFactsShown.value) {
        shownCount.value += 1;
      }
    }

    return {
      showWelcome,
      isSlidingOut,
      welcomeImages,
      enterSite,
      resourcesOpen,
      designImageLinks,
      conceptDesignLink,
      aiChatLink,
      openResources,
      closeResources,
      profile,
      yearsStudying,
      visibleFacts,
      allFactsShown,
      revealNextFact
    };
  }
}).mount("#app");