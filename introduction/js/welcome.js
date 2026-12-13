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
      profile,
      yearsStudying,
      visibleFacts,
      allFactsShown,
      revealNextFact
    };
  }
}).mount("#app");