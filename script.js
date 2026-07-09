const tabButtons = document.querySelectorAll('.tab-btn');
const panels = document.querySelectorAll('.panel');

const showPanel = (target) => {
  panels.forEach((panel) => {
    const isActive = panel.id === `${target}-panel`;
    panel.classList.toggle('hidden', !isActive);
  });

  tabButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.target === target);
  });
};

tabButtons.forEach((button) => {
  button.addEventListener('click', () => showPanel(button.dataset.target));
});

const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatFeed = document.getElementById('chat-feed');

const responses = {
  default: 'I can help you prioritize your schedule, surface campus opportunities, and plan your next milestone.',
  project: 'A focused sprint on portfolio polish and one applied AI project would fit your profile well.',
  placement: 'Your placement readiness is strong. I recommend preparing for product, analytics, and AI-driven roles.',
  faculty: 'I can help draft review notes, mentor reminders, and student progress summaries instantly.'
};

chatForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = chatInput.value.trim();
  if (!input) return;

  const userBubble = document.createElement('div');
  userBubble.className = 'ml-auto max-w-[85%] rounded-2xl bg-white/10 p-3 text-white';
  userBubble.textContent = input;
  chatFeed.appendChild(userBubble);

  let reply = responses.default;
  if (input.toLowerCase().includes('project')) reply = responses.project;
  if (input.toLowerCase().includes('placement')) reply = responses.placement;
  if (input.toLowerCase().includes('faculty')) reply = responses.faculty;

  const assistantBubble = document.createElement('div');
  assistantBubble.className = 'max-w-[85%] rounded-2xl bg-cyan-400/15 p-3 text-cyan-100';
  assistantBubble.textContent = reply;
  chatFeed.appendChild(assistantBubble);

  chatInput.value = '';
  chatFeed.scrollTop = chatFeed.scrollHeight;
});

showPanel('student');
