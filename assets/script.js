  // Your custom JavaScript goes here

  // ========== SMOOTH SCROLLING FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Adjust for fixed navbar
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== MOBILE MENU TOGGLE ==========
  const mobileMenuButton = document.querySelector('[aria-label="Open menu"]');
  const mobileMenu = document.querySelector('.fixed.inset-0.z-40.md\\:hidden');
  
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
      const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
      mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
      
      // Toggle mobile menu visibility
      if (isExpanded) {
        mobileMenu.classList.remove('opacity-100', 'visible', 'pointer-events-auto');
        mobileMenu.classList.add('opacity-0', 'invisible', 'pointer-events-none');
        document.body.style.overflow = 'auto';
      } else {
        mobileMenu.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
        mobileMenu.classList.add('opacity-100', 'visible', 'pointer-events-auto');
        document.body.style.overflow = 'hidden';
      }
    });
    
    // Close menu when clicking on a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuButton.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('opacity-100', 'visible', 'pointer-events-auto');
        mobileMenu.classList.add('opacity-0', 'invisible', 'pointer-events-none');
        document.body.style.overflow = 'auto';
      });
    });
  }

  // ========== ACTIVE NAV LINK HIGHLIGHT ==========
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 100)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-[#c9ff05]', 'font-semibold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-[#c9ff05]', 'font-semibold');
      }
    });
  });

  // ========== MUSIC PLAYER TOGGLE ==========
  const musicButton = document.querySelector('.fixed.bottom-6.right-6 button');
  const audioPlayer = document.querySelector('audio');
  
  if (musicButton && audioPlayer) {
    let isPlaying = false;
    
    musicButton.addEventListener('click', () => {
      if (isPlaying) {
        audioPlayer.pause();
        musicButton.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-radio w-5 h-5 text-primary">
            <path d="M16.247 7.761a6 6 0 0 1 0 8.478"></path>
            <path d="M19.075 4.933a10 10 0 0 1 0 14.134"></path>
            <path d="M4.925 19.067a10 10 0 0 1 0-14.134"></path>
            <path d="M7.753 16.239a6 6 0 0 1 0-8.478"></path>
            <circle cx="12" cy="12" r="2"></circle>
          </svg>
        `;
      } else {
        audioPlayer.play();
        musicButton.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-volume-2 w-5 h-5 text-primary">
            <path d="M11 4.702a.705.705 0 0 0-1.203-.498L5.045 8.453a.5.5 0 0 1-.348.143H2a1 1 0 0 0-1 1v4.808a1 1 0 0 0 1 1h2.697a.5.5 0 0 1 .348.143l4.752 4.249A.705.705 0 0 0 11 19.298z"></path>
            <path d="M16 9a5 5 0 0 1 0 6"></path>
            <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
          </svg>
        `;
      }
      isPlaying = !isPlaying;
    });
  }

  // ========== DROPDOWN MENUS ==========
  document.querySelectorAll('.relative.group').forEach(dropdown => {
    dropdown.addEventListener('mouseenter', () => {
      const menu = dropdown.querySelector('.absolute.top-full');
      if (menu) {
        menu.classList.remove('opacity-0', 'invisible');
        menu.classList.add('opacity-100', 'visible');
      }
    });
    
    dropdown.addEventListener('mouseleave', () => {
      const menu = dropdown.querySelector('.absolute.top-full');
      if (menu) {
        menu.classList.remove('opacity-100', 'visible');
        menu.classList.add('opacity-0', 'invisible');
      }
    });
  });

  console.log('Hoodlums website loaded successfully!');
