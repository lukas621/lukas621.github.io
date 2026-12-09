/* ── Voiceover + Closed Captions Engine ── */
(function(){
  var audio = document.getElementById('voAudio');
  var playBtn = document.getElementById('voPlayBtn');
  var playIcon = document.getElementById('voPlayIcon');
  var pauseIcon = document.getElementById('voPauseIcon');
  var progressFill = document.getElementById('voProgressFill');
  var progressWrap = document.getElementById('voProgressWrap');
  var timeLabel = document.getElementById('voTime');
  var ccBtn = document.getElementById('voCCBtn');
  var ccBar = document.getElementById('ccBar');
  var ccEnabled = true; // CC on by default
  ccBtn.classList.add('active');

  // Screen ID -> VO file. Keyed by data-screen; reordering cannot desync it.
  // Every file is recorded fresh for this course — no reuse from the pre-re-slot build.
  var voMap = {
    '1.1':'C01_S1.1_vo.mp3',
    '1.2':'C01_S1.2_vo.mp3',
    '1.3':'C01_S1.3_vo.mp3',
    '1.4':'C01_S1.4_vo.mp3',
    '2.1':'C01_S2.1_vo.mp3',
    '2.2':'C01_S2.2_vo.mp3',
    '2.3':'C01_S2.3_vo.mp3',
    '2.4':'C01_S2.4_vo.mp3',
    '2.5':'C01_S2.5_vo.mp3',
    '3.1':'C01_S3.1_vo.mp3',
    '3.2':'C01_S3.2_vo.mp3',
    '3.3':'C01_S3.3_vo.mp3',
    '3.4':'C01_S3.4_vo.mp3',
    '4.1':'C01_S4.1_vo.mp3',
    '5.1':'C01_S5.1_vo.mp3',
    '6.1':'C01_S6.1_vo.mp3',
    '6.2':'C01_S6.2_vo.mp3',
    '6.3':'C01_S6.3_vo.mp3',
    '6.4':'C01_S6.4_vo.mp3',
    '6.5':'C01_S6.5_vo.mp3'
  };

  // Captions are GENERATED from course_scripts_c01.py by generate_captions.py.
  // Do not hand-edit: edit the script and regenerate, so captions always match the
  // recorded audio. WCAG 2.1 AA — a caption that contradicts the narration fails.
  var ccData = {
    '1.1':[
      "Welcome to the Accessibility First Series.",
      "This is the introduction. It is not one of the eighteen guides -- it is the doorway to them.",
      "Over the next fifteen to twenty minutes you will learn how the series works, why accessibility at the hospital is treated as a standard of care rather than a compliance exercise, and the two frameworks that every one of the eighteen guides will ask you to use.",
      "Nothing here is abstract. Every idea in this introduction shows up again, in a corridor, at a reception desk, or in a handover, somewhere in the guides that follow.",
      "Let us begin."
    ],
    '1.2':[
      "Before the content, a word about shape -- because this series is not designed to be read once and filed away.",
      "The guides support five kinds of use. Self-directed learning, working through a guide on your own. Team learning sessions, where a unit takes one guide together -- usually the one closest to the patients they see.",
      "Leadership discussions, where managers examine how their own processes create or remove barriers. Orientation and onboarding, so a new colleague meets accessibility in their first weeks rather than their third year.",
      "And policy and practice development, using the guides as the reference when a procedure is being written or revised.",
      "Every guide is built the same way. Core concepts. Practical guidance. Real-world scenarios drawn from healthcare settings. Reflection questions that ask you to examine your own practice. And resources to go further.",
      "Once you know the shape of one guide, you know the shape of all eighteen."
    ],
    '1.3':[
      "A question worth answering early: who is this series for?",
      "Everyone at the hospital. That is not a courtesy -- it is the design. Administration. Educators and learners. Environmental services. Health care professionals. Leaders and managers. Operations. Patient relations. Research. Security.",
      "The reason the list is that long is that accessibility is not the responsibility of one office. A barrier is removed wherever it is found. Environmental services moving a bin that blocks a corridor removes a barrier.",
      "Someone in operations choosing an intake form with larger type removes a barrier. Security speaking directly to a person rather than to their companion removes a barrier.",
      "Accessibility is a shared responsibility across roles and functions. Whatever your role, some part of this series is about your day."
    ],
    '1.4':[
      "By the end of this introduction you will be able to do four things.",
      "First, describe what the Accessibility First Series is and how to use it -- so you can decide which guide you need and when.",
      "Second, explain why accessibility at the hospital goes beyond compliance, and why that distinction changes how you act rather than just what you know.",
      "Third, identify the five Guiding Principles and the legislative frameworks the series is built on -- the AODA, the Ontario Human Rights Code, and CSA B651.",
      "And fourth, apply the Accessibility in Practice model and the Accessibility Decision Path to an everyday situation. You will do exactly that before this course ends.",
      "These are the foundations. Guide 1 begins the moment they are in place."
    ],
    '2.1':[
      "Start with the commitment, because everything else follows from it.",
      "Accessibility at the hospital is a commitment to making sure every person who comes through our doors -- as a patient, a visitor, or a colleague -- can participate fully, and with dignity. Not be accommodated. Participate.",
      "That word matters. Accommodation implies a standard experience with an exception bolted on. Participation implies the experience was built for you in the first place.",
      "This series exists because accessibility is two things at once. It is a legal obligation, and we will look at the law directly in a few screens.",
      "And it is a core component of safe, equitable, person-centred care -- which means it is a clinical concern, not only an administrative one.",
      "There is a third reason, and the source is explicit about it. Historical and systemic factors shape who gets access and who does not. Recognising that is part of the work rather than a preface to it.",
      "This is not a checklist. It is a standard of care."
    ],
    '2.2':[
      "More than twenty-seven per cent of Canadians aged fifteen and older have at least one disability.",
      "More than one in four.",
      "Sit with that number for a moment, because it changes what \"accessibility\" is for. If one in four people who come through our doors may meet a barrier, then accessibility is not an exception being made for an unusual case.",
      "It is the ordinary condition of a large part of the people we serve.",
      "And many of those disabilities are non-visible. Chronic pain. Mental health disabilities. Learning disabilities. Hearing loss. You will very often not know, and you will very often not be told.",
      "One in four. That is your patients. Your colleagues. Your community. Quite possibly you."
    ],
    '2.3':[
      "Barriers are not abstract, so let us be specific about what they cost.",
      "A doorway too narrow for a wheelchair. A reception counter built at standing height. A booking system that only works if you can make a phone call.",
      "None of those were designed to exclude anyone. They are structural barriers all the same -- and they are not edge cases.",
      "When they exist, people delay the care they need. Or they do not come at all. The barrier does not announce itself as a barrier; it shows up later, as a missed appointment or a condition that has had longer to get worse."
    ],
    '2.4':[
      "The second cost is quieter, and harder to see.",
      "When a clinician assumes a patient has understood verbal instructions, and the patient has not, critical information is simply lost. Nobody notices at the time. The conversation felt fine.",
      "Misdiagnosis follows assumption. So does the wrong dose, the missed follow-up, and the consent that was never really informed.",
      "The fix is not complicated. It is asking rather than assuming -- and it takes about four seconds."
    ],
    '2.5':[
      "And the third cost is the one you never see, because it happens somewhere else.",
      "When barriers go unaddressed, people stop coming. They delay care. They miss follow-ups. They abandon treatment part-way through.",
      "They rarely complain first. Most people simply conclude that this place is not built for them, and they go away.",
      "Which is why this matters more than a standard being met. Every barrier we remove is a person who comes back."
    ],
    '3.1':[
      "Five principles run through the whole series. You will meet them again in every guide, so it is worth learning them here rather than picking them up in fragments.",
      "Dignity. Every person should be treated with respect and dignity. In the guides this one carries a longer name -- People First and Dignity: Ask, Listen, Act -- because dignity is a set of behaviours, not a feeling.",
      "Independence. People with disabilities should be supported in maintaining independence wherever possible. Note the direction of that sentence: supported in maintaining. Not assisted. Not managed.",
      "Inclusion and Participation. Patients, families, employees, and visitors with disabilities should be able to fully participate. Read that list again -- employees and visitors are in it. This is not only about patients.",
      "Barrier Prevention and Removal. Organizations should proactively identify and remove physical, communication, attitudinal, systemic, and technological barriers. Five kinds. Most people picture only the first.",
      "And Equity and Intersectionality. Disability experiences are shaped by intersecting identities -- age, culture, language, gender, and socioeconomic status.",
      "Two people with the same diagnosis can meet entirely different barriers, because everything else about their lives differs.",
      "Select each principle to read its description in full."
    ],
    '3.2':[
      "Accessibility at the hospital does not rest on goodwill. It rests on law.",
      "Three frameworks shape it. The first is the AODA -- the Accessibility for Ontarians with Disabilities Act. This is Ontario's accessibility law, and it is proactive by design. It does not ask us to respond when someone reports a barrier.",
      "It requires organizations like ours to identify, prevent, and remove barriers before anyone has to ask.",
      "The second is the Ontario Human Rights Code. Under the Code, the hospital has a duty to accommodate people with disabilities up to the point of undue hardship. That is a high bar, deliberately.",
      "It means the question is never whether we have to -- it is how far we can reasonably go.",
      "The third is CSA B651, the Canadian standard for accessible design of the built environment. It governs how our corridors, entrances, washrooms and counters are designed to be usable by everyone.",
      "These three set the floor. They are the minimum a hospital owes the people who walk through its doors. What we build on top of that floor is the subject of the next eighteen guides."
    ],
    '3.3':[
      "The first of the two tools you will carry through this series is the Accessibility in Practice model. Four interconnected areas. Select each one to explore it.",
      "Awareness. Recognising that accessibility needs may not be immediately visible. This is also where the source asks you to be mindful of bias, of assumptions, and of systemic barriers -- including those affecting Indigenous Peoples.",
      "Awareness is not a feeling of goodwill. It is the discipline of not concluding too early.",
      "Communication. Listen, ask, and adapt communication to the person's needs, their preferences, and their cultural context. Note the order of those three verbs. Listening comes first.",
      "Adapting comes last, once you actually know what you are adapting to.",
      "Environment. Making sure the physical, sensory and social environment is accessible, inclusive and safe -- and the source is explicit that this includes cultural safety and psychological comfort.",
      "A room can meet every building specification and still not be a place someone feels safe enough to speak up in.",
      "Response. Taking timely and respectful action to remove or reduce barriers, using flexibility, judgment, and the supports available to you. Timely is doing the work; respectful is how.",
      "These four are taught once, here. Every guide that follows applies them to its own subject -- vision, hearing, mental health, trauma -- so it is worth knowing them properly now."
    ],
    '3.4':[
      "You have the two frameworks. Now the question they both lead to: when an accessibility situation is actually in front of you, what do you do?",
      "The Accessibility Decision Path answers that in four steps. Select each one -- the examples on screen are taken directly from the series source, not invented for this course.",
      "Step one, Pause and Assess. Before you act, consider whether a person may have accessibility needs. Look for environmental, communication, or procedural barriers.",
      "Ask yourself how a policy or process might be affecting someone's access to care. Observing first is what prevents an assumption from becoming a decision.",
      "Step two, Listen and Ask. Ask what assistance or accommodation would be helpful. Ask the questions that accessibility legislation permits -- and only those. Listen to the person's experience and their preferences.",
      "Listening first is what keeps the response person-centred rather than procedure-centred.",
      "Step three, Apply and Adapt. Adjust communication methods. Modify a process or an environment where that is feasible. Identify reasonable alternatives where a restriction genuinely applies.",
      "Step four, Seek Support When Needed. A manager or supervisor. The equity office or accessibility resources. Patient relations or clinical leadership.",
      "Seeking support is not an admission of failure -- it is what keeps decisions consistent across a hospital of thousands of people.",
      "Four steps, and none of them are complicated. The path is not a script. It is a habit of pausing before acting -- and you will meet it again in every guide in this series."
    ],
    '4.1':[
      "Three quick questions to check what has landed so far.",
      "Two attempts each, and you will get feedback either way. This is a check, not an exam -- if a question catches you out, that is the useful part."
    ],
    '5.1':[
      "Eighteen guides sounds like a lot. It is easier to hold onto once you see that they move in three stages, and that the order is not arbitrary.",
      "Stage one is Foundations -- guides one to four. This is shared language. Guide 1 covers disability, dignity and inclusive design. Guide 2 examines perceptions, attitudes and barriers.",
      "Guide 3 covers vision disabilities, and Guide 4 covers sensory, hearing and communication. These four give you the vocabulary that every later guide assumes you already have.",
      "Stage two is Understanding Disability Experiences -- guides five to nine.",
      "Here the series slows down and goes disability by disability: physical disabilities and mobility, mental health disabilities, intellectual, developmental and learning disabilities, non-visible disabilities, and finally aging, disability and intersectionality.",
      "The purpose of this stage is depth -- the difference between knowing that barriers exist and recognising the specific one in front of you.",
      "Stage three is Applied Accessibility Practice -- guides ten to eighteen, and it is the longest, because it is where the series turns into behaviour. Engaging with confidence and respect. Service animals. Support persons. Assistive devices.",
      "Communication and information accessibility. Neurodiversity and sensory regulation. Trauma-informed accessibility. Crisis situations and de-escalation.",
      "And Guide 18, Indigenous Peoples and Accessibility, which aligns the series with Truth and Reconciliation Calls to Action eighteen through twenty-four.",
      "Select each stage to see the guides it contains. You are about to start at the very beginning, with Guide 1."
    ],
    '6.1':[
      "One idea to carry out of this introduction.",
      "Accessibility is not achieved solely through policies or regulations. It requires ongoing awareness, learning, and action.",
      "That sentence is from the series source, and it is the reason this is a series of eighteen guides rather than a single policy document.",
      "The frameworks set the floor. Everything above the floor is practice -- and practice is what the guides are for.",
      "Beyond compliance, toward dignity."
    ],
    '6.2':[
      "Before you move on, four things worth holding onto.",
      "One. This series is eighteen guides in three stages, and it is for everyone at the hospital -- not one office, not one profession.",
      "Two. Five Guiding Principles run through all of it. Dignity. Independence. Inclusion and participation. Barrier prevention and removal. Equity and intersectionality.",
      "Three. The AODA, the Ontario Human Rights Code, and CSA B651 set the legal floor. Knowing they exist changes the question from whether to act to how far you can go.",
      "And four. The Accessibility in Practice model and the Accessibility Decision Path are the two tools you will use in every guide that follows. You have already used one of them.",
      "That is the introduction. Guide 1 is next -- Foundations of Disability, Inclusion and Accessible Design."
    ],
    '6.3':[
      "Last thing, and it is the one that turns all of this into practice.",
      "This is your My Action Plan -- your MAP. It is the third of the three tools this introduction hands you, alongside the Accessibility in Practice model and the Decision Path. The difference is that this one is yours rather than the series'.",
      "Three fields. One thing you will stop doing. One thing you will start doing. And one thing you already do that you will keep doing -- because naming what already works matters as much as naming what does not.",
      "Keep them small and specific. \"Be more inclusive\" is not an action. \"Ask before I move someone's mobility aid\" is an action. \"Speak to the patient, not the person pushing the chair\" is an action. Something you could do on your next shift.",
      "And this is the part worth remembering: you will meet this page again as you work through the series.",
      "Each time, read what you wrote last and change it -- cross out what you have already made a habit, and add what the new guide has shown you.",
      "A plan you write once is a good intention. A plan you revise is a practice.",
      "This is yours. It is not sent to your manager and it is not marked. Save it, then print it if you want a copy to keep at your workstation."
    ],
    '6.4':[
      "Here is the whole series on one screen.",
      "You are in the Introduction. It is not one of the eighteen guides -- it is the doorway to them.",
      "Stage 1 is Foundations, Guides 1 through 4. That is where the shared language is built.",
      "Stage 2 is Understanding Disability Experiences, Guides 5 through 9, going disability by disability.",
      "Stage 3 is Applied Accessibility Practice, Guides 10 through 18, where the series turns into behaviour.",
      "Select any guide to see what it covers.",
      "Guide 1, Foundations of Disability, Inclusion and Accessible Design, is next."
    ],
    '6.5':[
      "Congratulations -- you have completed the Introduction to the Accessibility First Series.",
      "This introduction is the doorway to the series rather than one of its eighteen guides.",
      "The ideas you met today -- the five Guiding Principles, the legislative frameworks, the Accessibility in Practice model and the Accessibility Decision Path -- will appear in every guide that follows.",
      "On this screen you will find the resources that support this introduction, and the full Accessibility First Master Bibliography. The bibliography lives here, once. Every later guide links back to it rather than repeating it.",
      "If you have questions about accessibility at the hospital, reach out to Patient Relations, the equity and inclusion office, or your unit's accessibility lead.",
      "Thank you for investing your time in building a more accessible hospital. Every step you take matters.",
      "Next is Guide 1: Foundations of Disability, Inclusion and Accessible Design."
    ]
  };

  var currentSlide = null; // holds a screen ID (data-screen), not a slide number

  function formatTime(sec) {
    if (isNaN(sec)) return '0:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  // Build word-weighted timing breakpoints per slide
  var ccTimingCache = {};
  function getCCTimings(slideNum) {
    if (ccTimingCache[slideNum]) return ccTimingCache[slideNum];
    var segs = ccData[slideNum];
    if (!segs || !audio.duration) return null;
    var wordCounts = segs.map(function(s){ return s.split(/\s+/).length; });
    var totalWords = wordCounts.reduce(function(a,b){ return a+b; }, 0);
    var breakpoints = [];
    var cumulative = 0;
    for (var i = 0; i < segs.length; i++) {
      breakpoints.push(cumulative);
      cumulative += (wordCounts[i] / totalWords) * audio.duration;
    }
    ccTimingCache[slideNum] = breakpoints;
    return breakpoints;
  }

  function updateProgress() {
    if (!audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = pct + '%';
    timeLabel.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration);

    // Update CC text with word-weighted timing
    if (ccEnabled && ccData[currentSlide]) {
      var segs = ccData[currentSlide];
      var bp = getCCTimings(currentSlide);
      if (!bp) return;
      var idx = 0;
      for (var i = bp.length - 1; i >= 0; i--) {
        if (audio.currentTime >= bp[i]) { idx = i; break; }
      }
      ccBar.textContent = segs[idx];
      ccBar.classList.add('visible');
    }
  }

  function screenOf(slideNum) {
    var sec = document.querySelector('.slide[data-slide="' + slideNum + '"]');
    return sec ? sec.getAttribute('data-screen') : null;
  }

  function playSlideVO(slideNum) {
    var screen = screenOf(slideNum);
    currentSlide = screen;
    delete ccTimingCache[screen]; // recalc with new audio duration
    audio.pause();
    audio.currentTime = 0;
    progressFill.style.width = '0%';
    ccBar.classList.remove('visible');
    ccBar.textContent = '';

    var file = voMap[screen];
    if (!file) {
      playIcon.style.display = '';
      pauseIcon.style.display = 'none';
      timeLabel.textContent = '—';
      return;
    }

    audio.src = 'media/vo/' + file;
    audio.load();
    audio.play().then(function(){
      playIcon.style.display = 'none';
      pauseIcon.style.display = '';
    }).catch(function(){
      // Autoplay blocked — user must click play
      playIcon.style.display = '';
      pauseIcon.style.display = 'none';
    });
  }

  // Play/Pause button
  playBtn.addEventListener('click', function(){
    if (!audio.src || !voMap[currentSlide]) return;
    if (audio.paused) {
      audio.play();
      playIcon.style.display = 'none';
      pauseIcon.style.display = '';
    } else {
      audio.pause();
      playIcon.style.display = '';
      pauseIcon.style.display = 'none';
    }
  });

  // Progress bar click to seek
  progressWrap.addEventListener('click', function(e){
    if (!audio.duration) return;
    var rect = progressWrap.getBoundingClientRect();
    var pct = (e.clientX - rect.left) / rect.width;
    audio.currentTime = pct * audio.duration;
  });

  // CC toggle
  ccBtn.addEventListener('click', function(){
    ccEnabled = !ccEnabled;
    ccBtn.classList.toggle('active', ccEnabled);
    if (!ccEnabled) {
      ccBar.classList.remove('visible');
    }
  });

  // Audio events
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('ended', function(){
    playIcon.style.display = '';
    pauseIcon.style.display = 'none';
    ccBar.classList.remove('visible');
  });

  // Volume control
  var volBtn = document.getElementById('voVolBtn');
  var volRange = document.getElementById('voVolRange');
  var volIcon = document.getElementById('voVolIcon');
  var muteIcon = document.getElementById('voMuteIcon');
  audio.volume = 0.8;
  var savedVol = 0.8;
  volRange.addEventListener('input', function(){
    audio.volume = this.value / 100;
    savedVol = audio.volume;
    volIcon.style.display = audio.volume === 0 ? 'none' : '';
    muteIcon.style.display = audio.volume === 0 ? '' : 'none';
  });
  volBtn.addEventListener('click', function(){
    if (audio.volume > 0) {
      savedVol = audio.volume;
      audio.volume = 0;
      volRange.value = 0;
      volIcon.style.display = 'none';
      muteIcon.style.display = '';
    } else {
      audio.volume = savedVol || 0.8;
      volRange.value = Math.round(audio.volume * 100);
      volIcon.style.display = '';
      muteIcon.style.display = 'none';
    }
  });

  // Show/hide controls bar
  var controls = document.getElementById('voControls');
  var hideBtn = document.getElementById('voHideBtn');
  var showBtn = document.getElementById('voShowBtn');
  hideBtn.addEventListener('click', function(){
    controls.classList.add('hidden');
    showBtn.classList.add('visible');
  });
  showBtn.addEventListener('click', function(){
    controls.classList.remove('hidden');
    showBtn.classList.remove('visible');
  });

  // Hook into goSlide
  var _prevGoSlide = window.goSlide;
  window.goSlide = function(n){
    var beforeSlide = document.querySelector('.slide.active');
    var beforeN = beforeSlide ? parseInt(beforeSlide.getAttribute('data-slide')) : 0;
    _prevGoSlide(n);
    // Only play VO if slide actually changed
    var afterSlide = document.querySelector('.slide.active');
    var afterN = afterSlide ? parseInt(afterSlide.getAttribute('data-slide')) : beforeN;
    if (afterN !== beforeN) playSlideVO(afterN);
  };

  // Play VO after welcome dialog is dismissed (not on page load)
  // The welcome dialog click counts as user interaction, so autoplay works
  var voStarted = false;
  function startVOAfterWelcome() {
    if (voStarted) return;
    voStarted = true;
    var activeSlide = document.querySelector('.slide.active');
    var slideNum = activeSlide ? parseInt(activeSlide.getAttribute('data-slide')) : 1;
    setTimeout(function(){ playSlideVO(slideNum); }, 300);
  }
  var welcomeStart = document.getElementById('welcomeStartBtn');
  var welcomeResume = document.getElementById('welcomeResumeBtn2') || document.getElementById('welcomeResumeBtn');
  var welcomeStartOver = document.getElementById('welcomeStartOverBtn');
  if (welcomeStart) welcomeStart.addEventListener('click', startVOAfterWelcome);
  if (welcomeResume) welcomeResume.addEventListener('click', startVOAfterWelcome);
  if (welcomeStartOver) welcomeStartOver.addEventListener('click', startVOAfterWelcome);
  // Fallback if no welcome dialog
  if (!welcomeStart) setTimeout(function(){ playSlideVO(1); }, 500);
})();
