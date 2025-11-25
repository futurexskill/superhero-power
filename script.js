// Superhero Data Arrays
const superheroPrefixes = [
    "Captain", "Super", "Wonder", "Mega", "Ultra", "Turbo", "Lightning", 
    "Thunder", "Invisible", "Flying", "Amazing", "Incredible", "Fantastic", 
    "Mighty", "Power", "Speed", "Iron", "Steel", "Diamond", "Golden",
    "Silver", "Cosmic", "Quantum", "Atomic", "Electric", "Magnetic",
    "Sonic", "Blazing", "Frozen", "Shadow", "Bright", "Dark", "Neon"
];

const superheroNouns = [
    "Sandwich", "Banana", "Pickle", "Donut", "Pancake", "Waffle", "Cookie",
    "Pizza", "Taco", "Burrito", "Spaghetti", "Marshmallow", "Jellybean",
    "Cupcake", "Muffin", "Bagel", "Pretzel", "Popcorn", "Cheese", "Butter",
    "Ninja", "Pirate", "Robot", "Dinosaur", "Unicorn", "Dragon", "Phoenix",
    "Wizard", "Knight", "Warrior", "Guardian", "Defender", "Ranger",
    "Socks", "Shoes", "Hat", "Glasses", "Umbrella", "Backpack", "Pencil",
    "Eraser", "Ruler", "Stapler", "Calculator", "Keyboard", "Mouse"
];

const superpowers = [
    "Super Speed Sandwich Making",
    "Ability to Turn Anything into Pizza",
    "Can Make People Laugh Uncontrollably",
    "Shoots Rainbow Beams from Eyes",
    "Can Talk to All Animals (Even Grumpy Cats)",
    "Turns Vegetables into Candy",
    "Can Clean Any Room in 3 Seconds",
    "Makes Perfect Paper Airplanes That Actually Fly",
    "Can Find Lost Socks Instantly",
    "Summons Puppies When Sad",
    "Can Make Anyone's Day Better with Hugs",
    "Shoots Glitter That Makes Everything Sparkly",
    "Can Fly, But Only While Singing Loudly",
    "Turns Homework into Comic Books",
    "Can Make Plants Grow Super Fast (Even Cacti Dance)",
    "Speaks Every Language (Including Cat and Dog)",
    "Can Make Broccoli Taste Like Ice Cream",
    "Shoots Bubbles That Never Pop",
    "Can Make Time Go Slower During Fun Activities",
    "Turns Rainy Days into Snow Days",
    "Can Make Anyone Feel Confident",
    "Shoots Silly String from Fingertips",
    "Can Make Electronics Work Just by Touching Them",
    "Turns Boring Meetings into Dance Parties",
    "Can Make Vegetables Taste Like Pizza",
    "Shoots Confetti from Hands",
    "Can Make Anyone Forget Their Worries",
    "Turns Trash into Treasure",
    "Can Make Bad Days Disappear",
    "Shoots Heart-Shaped Bubbles That Spread Love",
    "Can Make Anyone's Dreams Come True (Small Ones)",
    "Turns Stairs into Slides",
    "Can Make Chores Fun and Musical",
    "Shoots Shooting Stars from Palms",
    "Can Make Anyone Feel Like a Superhero",
    "Turns Frowns Upside Down Literally",
    "Can Make Vegetables Grow into Fun Shapes",
    "Shoots Magic Dust That Fixes Broken Things",
    "Can Make Anyone Feel Brave",
    "Turns Ordinary Objects into Bouncy Balls"
];

const funnyAdjectives = [
    "Gigantic", "Tiny", "Sparkly", "Bouncy", "Wobbly", "Stretchy", 
    "Fuzzy", "Slimy", "Crunchy", "Fluffy", "Sticky", "Slippery",
    "Gooey", "Bumpy", "Smooth", "Rough", "Soft", "Hard", "Loud",
    "Quiet", "Fast", "Slow", "Hot", "Cold", "Warm", "Cool"
];

// Global Variables
let currentHero = null;
let savedHeroes = JSON.parse(localStorage.getItem('savedHeroes')) || [];

// DOM Elements
const generateBtn = document.getElementById('generateBtn');
const saveBtn = document.getElementById('saveBtn');
const clearBtn = document.getElementById('clearBtn');
const heroName = document.getElementById('heroName');
const heroPower = document.getElementById('heroPower');
const favoritesContainer = document.getElementById('favoritesContainer');
const powEffect = document.getElementById('powEffect');
const boomEffect = document.getElementById('boomEffect');
const zapEffect = document.getElementById('zapEffect');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    displayFavorites();
    addEventListeners();
    
    // Add some initial sparkle
    setTimeout(() => {
        showComicEffect('pow');
    }, 1000);
});

// Event Listeners
function addEventListeners() {
    generateBtn.addEventListener('click', generateHero);
    saveBtn.addEventListener('click', saveCurrentHero);
    clearBtn.addEventListener('click', clearAllHeroes);
}

// Generate Random Hero
function generateHero() {
    // Show comic effect
    showComicEffect(getRandomComicEffect());
    
    // Generate hero name
    const prefix = getRandomItem(superheroPrefixes);
    const adjective = Math.random() > 0.3 ? getRandomItem(funnyAdjectives) + " " : "";
    const noun = getRandomItem(superheroNouns);
    const heroNameText = `${prefix} ${adjective}${noun}`;
    
    // Generate superpower
    const heroPowerText = getRandomItem(superpowers);
    
    // Store current hero
    currentHero = {
        name: heroNameText,
        power: heroPowerText,
        id: Date.now()
    };
    
    // Animate the reveal
    animateHeroReveal(heroNameText, heroPowerText);
    
    // Enable save button
    saveBtn.disabled = false;
    
    // Add button shake effect
    generateBtn.style.animation = 'none';
    setTimeout(() => {
        generateBtn.style.animation = '';
    }, 10);
}

// Animate Hero Reveal
function animateHeroReveal(name, power) {
    const heroCard = document.querySelector('.hero-card');
    
    // Add loading effect
    heroCard.style.transform = 'scale(0.9)';
    heroCard.style.opacity = '0.7';
    
    setTimeout(() => {
        heroName.textContent = name;
        heroPower.textContent = power;
        
        // Restore normal state with bounce
        heroCard.style.transform = 'scale(1)';
        heroCard.style.opacity = '1';
        heroCard.style.animation = 'none';
        setTimeout(() => {
            heroCard.style.animation = 'fadeIn 0.8s ease-out';
        }, 10);
        
        // Change hero icon randomly
        const heroIcon = document.querySelector('.hero-icon');
        const icons = ['🦸‍♀️', '🦸‍♂️', '🦸', '🤖', '👸', '🤴', '🧙‍♀️', '🧙‍♂️', '🥷', '👩‍🚀', '👨‍🚀'];
        heroIcon.textContent = getRandomItem(icons);
        
    }, 300);
}

// Show Comic Effect
function showComicEffect(effectType) {
    let effect;
    
    switch(effectType) {
        case 'pow':
            effect = powEffect;
            break;
        case 'boom':
            effect = boomEffect;
            break;
        case 'zap':
            effect = zapEffect;
            break;
        default:
            effect = powEffect;
    }
    
    // Reset animation
    effect.classList.remove('show-effect');
    
    // Trigger animation
    setTimeout(() => {
        effect.classList.add('show-effect');
    }, 10);
    
    // Remove class after animation
    setTimeout(() => {
        effect.classList.remove('show-effect');
    }, 800);
}

// Get Random Comic Effect
function getRandomComicEffect() {
    const effects = ['pow', 'boom', 'zap'];
    return getRandomItem(effects);
}

// Save Current Hero
function saveCurrentHero() {
    if (!currentHero) return;
    
    // Check if hero already exists
    const exists = savedHeroes.some(hero => 
        hero.name === currentHero.name && hero.power === currentHero.power
    );
    
    if (exists) {
        alert('This hero is already in your favorites!');
        return;
    }
    
    // Add to saved heroes
    savedHeroes.push(currentHero);
    
    // Save to localStorage
    localStorage.setItem('savedHeroes', JSON.stringify(savedHeroes));
    
    // Update display
    displayFavorites();
    
    // Show effect
    showComicEffect('boom');
    
    // Disable save button temporarily
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<span class="btn-text">SAVED! ✓</span><span class="btn-effect">⭐</span>';
    
    setTimeout(() => {
        saveBtn.innerHTML = '<span class="btn-text">SAVE FAVORITE</span><span class="btn-effect">⭐</span>';
        saveBtn.disabled = false;
    }, 2000);
}

// Display Favorites
function displayFavorites() {
    if (savedHeroes.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="no-favorites">
                <p>No heroes saved yet! Generate and save your favorites!</p>
            </div>
        `;
        clearBtn.style.display = 'none';
        return;
    }
    
    favoritesContainer.innerHTML = savedHeroes.map(hero => `
        <div class="favorite-hero" data-id="${hero.id}">
            <button class="remove-btn" onclick="removeHero(${hero.id})">×</button>
            <div class="hero-icon">🦸</div>
            <h4>${hero.name}</h4>
            <p>${hero.power}</p>
        </div>
    `).join('');
    
    clearBtn.style.display = 'block';
}

// Remove Individual Hero
function removeHero(heroId) {
    savedHeroes = savedHeroes.filter(hero => hero.id !== heroId);
    localStorage.setItem('savedHeroes', JSON.stringify(savedHeroes));
    displayFavorites();
    showComicEffect('zap');
}

// Clear All Heroes
function clearAllHeroes() {
    if (savedHeroes.length === 0) return;
    
    const confirmed = confirm('Are you sure you want to remove all your favorite heroes?');
    if (confirmed) {
        savedHeroes = [];
        localStorage.setItem('savedHeroes', JSON.stringify(savedHeroes));
        displayFavorites();
        showComicEffect('boom');
    }
}

// Utility Functions
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Fun Interactive Features
function addRandomSparkles() {
    const sparkles = ['✨', '⭐', '💫', '🌟', '💥'];
    const sparkle = document.createElement('div');
    sparkle.textContent = getRandomItem(sparkles);
    sparkle.style.position = 'fixed';
    sparkle.style.left = Math.random() * window.innerWidth + 'px';
    sparkle.style.top = Math.random() * window.innerHeight + 'px';
    sparkle.style.fontSize = '2rem';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '999';
    sparkle.style.animation = 'fadeIn 0.5s ease-out, float 2s ease-in-out';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 2500);
}

// Add sparkles periodically
setInterval(addRandomSparkles, 5000);

// Add click effects to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Easter Egg: Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s infinite';
        
        // Add rainbow animation
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                25% { filter: hue-rotate(90deg); }
                50% { filter: hue-rotate(180deg); }
                75% { filter: hue-rotate(270deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        alert('🌈 RAINBOW MODE ACTIVATED! You found the secret code! 🌈');
        
        setTimeout(() => {
            document.body.style.animation = '';
            rainbowStyle.remove();
        }, 10000);
        
        konamiCode = [];
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Space or Enter to generate hero
    if (e.code === 'Space' || e.code === 'Enter') {
        if (e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            generateHero();
        }
    }
    
    // S key to save hero
    if (e.code === 'KeyS' && !saveBtn.disabled) {
        e.preventDefault();
        saveCurrentHero();
    }
});

// Add fun facts rotation
const funFacts = [
    "🎯 Pro Tip: Try generating multiple heroes to find the funniest combinations!",
    "🦸‍♀️ Did you know: There are over 1,000 possible superhero combinations!",
    "✨ Fun Fact: The sillier the power, the more awesome the hero!",
    "🎮 Secret: Try pressing space bar to generate heroes faster!",
    "🌟 Tip: Save your favorites to build your own superhero team!",
    "🎪 Fun Fact: Every hero has a 100% chance of being totally awesome!",
    "🚀 Pro Tip: The best superheroes have the most ridiculous powers!"
];

let currentFactIndex = 0;

function rotateFunFacts() {
    const factBubble = document.querySelector('.fact-bubble p');
    if (factBubble) {
        factBubble.style.opacity = '0';
        
        setTimeout(() => {
            currentFactIndex = (currentFactIndex + 1) % funFacts.length;
            factBubble.textContent = funFacts[currentFactIndex];
            factBubble.style.opacity = '1';
        }, 300);
    }
}

// Rotate fun facts every 8 seconds
setInterval(rotateFunFacts, 8000);