// --- Constants & Mock Data ---
const SOUTH_INDIAN_STATIONS = [
  'Chennai Central',
  'Bengaluru City',
  'Hyderabad Deccan',
  'Kochi Terminal',
  'Madurai Junction',
  'Coimbatore Main',
  'Thiruvananthapuram Central',
  'Mysuru Junction',
  'Visakhapatnam',
  'Vijayawada Junction'
];

const MOCK_TRAINS = [
  // Chennai to Bengaluru
  { id: '12657', name: 'Bengaluru Mail', source: 'Chennai Central', destination: 'Bengaluru City', departure: '22:50', arrival: '04:30', duration: '5h 40m', status: 'On Time', price: 320 },
  { id: '12007', name: 'Shatabdi Express', source: 'Chennai Central', destination: 'Bengaluru City', departure: '06:00', arrival: '11:00', duration: '5h 00m', status: 'On Time', price: 980 },
  { id: '12639', name: 'Brindavan Express', source: 'Chennai Central', destination: 'Bengaluru City', departure: '07:40', arrival: '13:40', duration: '6h 00m', status: 'On Time', price: 210 },
  { id: '12607', name: 'Lalbagh Express', source: 'Chennai Central', destination: 'Bengaluru City', departure: '15:30', arrival: '21:35', duration: '6h 05m', status: 'Delayed', price: 210 },
  { id: '22625', name: 'Double Decker', source: 'Chennai Central', destination: 'Bengaluru City', departure: '07:25', arrival: '13:10', duration: '5h 45m', status: 'On Time', price: 450 },

  // Bengaluru to Chennai
  { id: '12658', name: 'Chennai Mail', source: 'Bengaluru City', destination: 'Chennai Central', departure: '22:40', arrival: '04:15', duration: '5h 35m', status: 'On Time', price: 320 },
  { id: '12008', name: 'Shatabdi Express', source: 'Bengaluru City', destination: 'Chennai Central', departure: '16:20', arrival: '21:25', duration: '5h 05m', status: 'On Time', price: 980 },
  { id: '12640', name: 'Brindavan Express', source: 'Bengaluru City', destination: 'Chennai Central', departure: '15:10', arrival: '21:05', duration: '5h 55m', status: 'On Time', price: 210 },
  { id: '12608', name: 'Lalbagh Express', source: 'Bengaluru City', destination: 'Chennai Central', departure: '06:20', arrival: '12:15', duration: '5h 55m', status: 'On Time', price: 210 },

  // Chennai to Hyderabad
  { id: '12759', name: 'Charminar Express', source: 'Chennai Central', destination: 'Hyderabad Deccan', departure: '18:10', arrival: '08:00', duration: '13h 50m', status: 'On Time', price: 540 },
  { id: '12603', name: 'Hyderabad Exp', source: 'Chennai Central', destination: 'Hyderabad Deccan', departure: '16:45', arrival: '05:50', duration: '13h 05m', status: 'On Time', price: 480 },
  { id: '12733', name: 'Narayanadri Exp', source: 'Chennai Central', destination: 'Hyderabad Deccan', departure: '20:05', arrival: '09:05', duration: '13h 00m', status: 'Delayed', price: 520 },

  // Hyderabad to Chennai
  { id: '12760', name: 'Charminar Express', source: 'Hyderabad Deccan', destination: 'Chennai Central', departure: '18:00', arrival: '07:55', duration: '13h 55m', status: 'On Time', price: 540 },
  { id: '12604', name: 'Chennai Exp', source: 'Hyderabad Deccan', destination: 'Chennai Central', departure: '16:50', arrival: '05:40', duration: '12h 50m', status: 'On Time', price: 480 },

  // Bengaluru to Kochi
  { id: '12677', name: 'Intercity Exp', source: 'Bengaluru City', destination: 'Kochi Terminal', departure: '06:15', arrival: '16:55', duration: '10h 40m', status: 'On Time', price: 280 },
  { id: '16315', name: 'Kochuveli Exp', source: 'Bengaluru City', destination: 'Kochi Terminal', departure: '16:35', arrival: '02:30', duration: '9h 55m', status: 'On Time', price: 350 },
  { id: '16526', name: 'Island Express', source: 'Bengaluru City', destination: 'Kochi Terminal', departure: '20:10', arrival: '07:20', duration: '11h 10m', status: 'Delayed', price: 310 },

  // Kochi to Bengaluru
  { id: '12678', name: 'Intercity Exp', source: 'Kochi Terminal', destination: 'Bengaluru City', departure: '09:10', arrival: '19:50', duration: '10h 40m', status: 'On Time', price: 280 },
  { id: '16316', name: 'Bengaluru Exp', source: 'Kochi Terminal', destination: 'Bengaluru City', departure: '20:30', arrival: '08:35', duration: '12h 05m', status: 'On Time', price: 350 },

  // Chennai to Madurai
  { id: '12633', name: 'Kanyakumari Exp', source: 'Chennai Central', destination: 'Madurai Junction', departure: '17:15', arrival: '00:40', duration: '7h 25m', status: 'On Time', price: 410 },
  { id: '12637', name: 'Pandian Express', source: 'Chennai Central', destination: 'Madurai Junction', departure: '21:40', arrival: '05:35', duration: '7h 55m', status: 'On Time', price: 450 },
  { id: '22623', name: 'Madurai SF Exp', source: 'Chennai Central', destination: 'Madurai Junction', departure: '22:05', arrival: '07:10', duration: '9h 05m', status: 'On Time', price: 380 },
  { id: '12631', name: 'Nellai Express', source: 'Chennai Central', destination: 'Madurai Junction', departure: '20:10', arrival: '04:00', duration: '7h 50m', status: 'On Time', price: 420 },

  // Madurai to Chennai
  { id: '12634', name: 'Kanyakumari Exp', source: 'Madurai Junction', destination: 'Chennai Central', departure: '22:10', arrival: '06:10', duration: '8h 00m', status: 'On Time', price: 410 },
  { id: '12638', name: 'Pandian Express', source: 'Madurai Junction', destination: 'Chennai Central', departure: '21:20', arrival: '05:15', duration: '7h 55m', status: 'On Time', price: 450 },

  // Hyderabad to Bengaluru
  { id: '12785', name: 'Kacheguda Exp', source: 'Hyderabad Deccan', destination: 'Bengaluru City', departure: '19:05', arrival: '06:25', duration: '11h 20m', status: 'On Time', price: 490 },
  { id: '12735', name: 'Garib Rath', source: 'Hyderabad Deccan', destination: 'Bengaluru City', departure: '20:30', arrival: '08:10', duration: '11h 40m', status: 'On Time', price: 650 },

  // Bengaluru to Hyderabad
  { id: '12786', name: 'Kacheguda Exp', source: 'Bengaluru City', destination: 'Hyderabad Deccan', departure: '18:20', arrival: '05:40', duration: '11h 20m', status: 'On Time', price: 490 },
  { id: '12736', name: 'Garib Rath', source: 'Bengaluru City', destination: 'Hyderabad Deccan', departure: '19:15', arrival: '06:45', duration: '11h 30m', status: 'On Time', price: 650 },

  // Coimbatore to Chennai
  { id: '12674', name: 'Cheran Express', source: 'Coimbatore Main', destination: 'Chennai Central', departure: '22:50', arrival: '07:00', duration: '8h 10m', status: 'On Time', price: 390 },
  { id: '12676', name: 'Kovai Express', source: 'Coimbatore Main', destination: 'Chennai Central', departure: '15:15', arrival: '22:50', duration: '7h 35m', status: 'On Time', price: 230 },
  { id: '12244', name: 'Shatabdi Exp', source: 'Coimbatore Main', destination: 'Chennai Central', departure: '15:05', arrival: '21:50', duration: '6h 45m', status: 'On Time', price: 920 },

  // Chennai to Coimbatore
  { id: '12673', name: 'Cheran Express', source: 'Chennai Central', destination: 'Coimbatore Main', departure: '22:10', arrival: '06:00', duration: '7h 50m', status: 'On Time', price: 390 },
  { id: '12675', name: 'Kovai Express', source: 'Chennai Central', destination: 'Coimbatore Main', departure: '06:10', arrival: '13:50', duration: '7h 40m', status: 'On Time', price: 230 },
  { id: '12243', name: 'Shatabdi Exp', source: 'Chennai Central', destination: 'Coimbatore Main', departure: '07:10', arrival: '14:05', duration: '6h 55m', status: 'On Time', price: 920 },
];

// --- State Management ---
let state = {
  currentScreen: 'home',
  trains: [...MOCK_TRAINS],
  bookings: [],
  selectedTrain: null,
  searchFilters: {
    source: SOUTH_INDIAN_STATIONS[0],
    destination: SOUTH_INDIAN_STATIONS[1],
    sortBy: 'departure'
  },
  visualizer: {
    queue: [101, 202, 303, 404],
    stack: [505, 606, 707],
    singlyList: [10, 20, 30],
    doublyList: [15, 25, 35],
    circularList: [5, 15, 25],
    sortArray: [10, 45, 20, 80, 35, 60, 15, 95, 50, 30, 75, 25, 40, 85, 55],
    insertionSortArray: [85, 12, 59, 45, 72, 33, 8, 91, 24, 66],
    isSorting: false
  }
};

// --- Helper Functions ---
function setScreen(screen) {
  state.currentScreen = screen;
  render();
  window.scrollTo(0, 0);
}

function addBooking(booking) {
  state.bookings.push(booking);
}

function addTrain(train) {
  state.trains.push(train);
  render();
}

function removeTrain(id) {
  state.trains = state.trains.filter(t => t.id !== id);
  render();
}

// --- Templates ---

function HeaderTemplate() {
  if (state.currentScreen === 'admin') return '';
  
  return `
    <header class="relative z-50 border-b-4 border-black bg-[#f8f5f5]">
      <nav class="flex flex-wrap items-center justify-between px-6 py-4 md:px-12">
        <div class="flex items-center gap-3 cursor-pointer" onclick="setScreen('home')">
          <div class="w-10 h-10 bg-[#ff0000] border-4 border-black flex items-center justify-center">
            <i data-lucide="train" class="text-white"></i>
          </div>
          <h2 class="text-2xl font-black uppercase tracking-tighter">RailDSA</h2>
        </div>
        <div class="hidden lg:flex items-center gap-1">
          ${['search', 'booking', 'visualizer'].map(s => `
            <button
              onclick="setScreen('${s}')"
              class="px-4 py-2 font-bold uppercase transition-colors ${
                state.currentScreen === s ? 'bg-[#ffcc00]' : 'hover:bg-slate-200'
              }"
            >
              ${s}
            </button>
          `).join('')}
          <button 
            onclick="setScreen('admin')"
            class="px-4 py-2 font-bold uppercase border-l-4 border-black ml-4 hover:bg-black hover:text-white transition-all"
          >
            Login
          </button>
        </div>
      </nav>
    </header>
  `;
}

function FooterTemplate() {
  if (state.currentScreen === 'admin') return '';

  return `
    <footer class="bg-black text-white p-12 relative z-10 border-t-8 border-[#ff0000]">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div>
          <h2 class="text-4xl font-black uppercase mb-4 tracking-tighter">RAILDSA</h2>
          <p class="text-slate-400 max-w-xs font-medium uppercase text-xs leading-relaxed">
            Standardizing efficiency through geometric precision and algorithmic rigor.
          </p>
        </div>
        <div class="flex gap-12 font-bold uppercase text-sm">
          <div class="flex flex-col gap-2">
            <a class="hover:text-[#ff0000] flex items-center gap-2" href="#"><i data-lucide="github" size="16"></i> Github</a>
            <a class="hover:text-[#0055ff] flex items-center gap-2" href="#"><i data-lucide="book-open" size="16"></i> Documentation</a>
            <a class="hover:text-[#ffcc00] flex items-center gap-2" href="#"><i data-lucide="lightbulb" size="16"></i> Theory</a>
          </div>
          <div class="flex flex-col gap-2 text-slate-500">
            <span>2026 - EEE B</span>
            <span>RailDsa - presented by Parameswaran, Vishnu Kaarthik, Sachithananth</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function HomeTemplate() {
  return `
    <div class="flex flex-col animate-fade-in">
      <section class="grid grid-cols-1 md:grid-cols-12 border-b-4 border-black">
        <div class="md:col-span-7 p-8 md:p-16 flex flex-col justify-center border-r-0 md:border-r-4 border-black bg-white animate-slide-up">
          <h1 class="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter mb-8">
            Railway <br/>
            <span class="text-[#ff0000]">Reservation</span> <br/> 
            System – <br/>
            <span class="bg-[#ffcc00] px-2">DSA Visuals</span>
          </h1>
          <p class="text-xl font-medium max-w-xl mb-10 border-l-8 border-[#0055ff] pl-6">
            Experience the architecture of efficiency. We use advanced Data Structures and Algorithms to power the future of rail management, visualized through Bauhaus geometry.
          </p>
          <div class="flex flex-wrap gap-4">
            <button 
              onclick="setScreen('search')"
              class="bg-[#ff0000] text-white font-black uppercase px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              Get Started
            </button>
            <button 
              onclick="setScreen('visualizer')"
              class="bg-white text-black font-black uppercase px-8 py-4 border-4 border-black hover:translate-x-1 hover:translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              View Visualizer
            </button>
          </div>
        </div>
        <div class="md:col-span-5 bg-[#ffcc00] flex items-center justify-center p-8 relative overflow-hidden min-h-[400px]">
          <div class="w-full h-full border-4 border-black bg-white overflow-hidden">
            <img 
              src="https://picsum.photos/seed/railway/1200/800" 
              alt="Abstract Train Tracks"
              class="w-full h-full object-cover"
              referrerpolicy="no-referrer"
            />
          </div>
          <div class="absolute bottom-4 left-4 right-4 h-24 bg-[#0055ff] border-4 border-black flex items-center px-4 gap-2">
            <div class="w-12 h-12 bg-[#ff0000] border-4 border-black flex-shrink-0"></div>
            <div class="w-12 h-12 bg-white border-4 border-black flex-shrink-0"></div>
            <div class="w-12 h-12 bg-[#ffcc00] border-4 border-black flex-shrink-0"></div>
            <div class="w-12 h-12 bg-white border-4 border-black flex-shrink-0 opacity-50"></div>
            <div class="ml-auto text-white font-black uppercase text-xs">FIFO QUEUE</div>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-black gap-[4px] border-b-4 border-black">
        ${[
          { icon: 'search', title: 'Search Trains', desc: "Optimal route calculation using Dijkstra's algorithm.", screen: 'search' },
          { icon: 'ticket', title: 'Book Ticket', desc: "Priority Queue implementation for seat allocation.", screen: 'booking' },
          { icon: 'info', title: 'Retrieve Ticket', desc: "Instant lookup via Hash Map indexing.", screen: 'retrieval' },
          { icon: 'play', title: 'DSA Visualizer', desc: "Real-time data flow visualization module.", screen: 'visualizer' },
          { icon: 'layout-dashboard', title: 'Admin Dashboard', desc: "Node management and graph edge editing.", screen: 'admin' },
        ].map((item, i) => `
          <div 
            onclick="setScreen('${item.screen}')"
            class="p-8 flex flex-col gap-4 transition-colors cursor-pointer group ${
              i % 2 === 0 ? 'bg-white hover:bg-[#ff0000]' : 'bg-white hover:bg-[#0055ff]'
            }"
          >
            <div class="group-hover:text-white"><i data-lucide="${item.icon}" size="40"></i></div>
            <h3 class="text-xl font-black uppercase group-hover:text-white">${item.title}</h3>
            <p class="text-sm font-medium group-hover:text-white/80">${item.desc}</p>
          </div>
        `).join('')}
      </section>

      <section class="p-8 md:p-16 bauhaus-grid">
        <div class="flex flex-col md:flex-row gap-12 items-start">
          <div class="w-full md:w-1/3">
            <h2 class="text-4xl font-black uppercase mb-6 tracking-tighter">The Visualizer</h2>
            <div class="h-2 w-24 bg-[#ff0000] mb-8"></div>
            <p class="font-bold mb-6">Watch how passengers (data) move through the station (memory buffers).</p>
            <ul class="space-y-4 font-bold uppercase text-sm">
              <li class="flex items-center gap-2"><span class="w-4 h-4 bg-[#ff0000]"></span> Stack-based Undo Actions</li>
              <li class="flex items-center gap-2"><span class="w-4 h-4 bg-[#0055ff]"></span> Graph Node Highlighting</li>
              <li class="flex items-center gap-2"><span class="w-4 h-4 bg-[#ffcc00]"></span> Tree-based Search Path</li>
            </ul>
          </div>
          <div class="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div class="border-4 border-black bg-white overflow-hidden group">
              <div class="h-48 bg-[#0055ff] relative overflow-hidden flex items-center justify-center">
                <div class="flex gap-2">
                  <div class="w-10 h-10 bg-white border-2 border-black"></div>
                  <div class="w-10 h-10 bg-white border-2 border-black translate-y-2"></div>
                  <div class="w-10 h-10 bg-white border-2 border-black -translate-y-2"></div>
                </div>
              </div>
              <div class="p-6">
                <h4 class="font-black uppercase mb-2">Queue Logic</h4>
                <p class="text-sm">Dynamic passenger queuing system visualization.</p>
              </div>
            </div>
            <div class="border-4 border-black bg-white overflow-hidden group">
              <div class="h-48 bg-[#ff0000] relative overflow-hidden flex items-center justify-center">
                <div class="relative w-20 h-20">
                  <div class="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-white rounded-full border-2 border-black"></div>
                  <div class="absolute bottom-0 left-0 w-6 h-6 bg-white rounded-full border-2 border-black"></div>
                  <div class="absolute bottom-0 right-0 w-6 h-6 bg-white rounded-full border-2 border-black"></div>
                </div>
              </div>
              <div class="p-6">
                <h4 class="font-black uppercase mb-2">Graph Theory</h4>
                <p class="text-sm">Station interconnection and pathfinding nodes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function SearchTemplate() {
  const filteredTrains = state.trains.filter(t => 
    t.source === state.searchFilters.source && t.destination === state.searchFilters.destination
  );

  const sortedTrains = [...filteredTrains].sort((a, b) => {
    const criteria = state.searchFilters.sortBy;
    if (criteria === 'price') return a.price - b.price;
    if (criteria === 'departure') return a.departure.localeCompare(b.departure);
    if (criteria === 'arrival') return a.arrival.localeCompare(b.arrival);
    if (criteria === 'id') return a.id.localeCompare(b.id);
    return 0;
  });

  return `
    <div class="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
      <section class="mb-16">
        <div class="inline-block bg-[#ff0000] text-white px-8 py-4 border-4 border-black mb-8 animate-slide-up">
          <h2 class="text-5xl font-black uppercase tracking-tighter">Find Your Route</h2>
        </div>
        <div class="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <form id="search-form" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="flex flex-col gap-2">
              <label class="font-bold uppercase text-xs tracking-widest">Source Station</label>
              <select name="source" class="bauhaus-input">
                ${SOUTH_INDIAN_STATIONS.map(s => `<option value="${s}" ${state.searchFilters.source === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            <div class="flex flex-col gap-2">
              <label class="font-bold uppercase text-xs tracking-widest">Destination</label>
              <select name="destination" class="bauhaus-input">
                ${SOUTH_INDIAN_STATIONS.map(s => `<option value="${s}" ${state.searchFilters.destination === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
            <div class="flex flex-col gap-2">
              <label class="font-bold uppercase text-xs tracking-widest">Travel Date</label>
              <input type="date" class="bauhaus-input" value="2026-03-12" />
            </div>
            <div class="flex flex-col gap-2">
              <label class="font-bold uppercase text-xs tracking-widest">Train Category</label>
              <select class="bauhaus-input">
                <option>All Types</option>
                <option>Express</option>
                <option>Shatabdi</option>
                <option>Mail</option>
              </select>
            </div>
            <div class="lg:col-span-3 flex flex-col md:flex-row items-center gap-6">
              <div class="flex items-center gap-4 w-full md:w-auto">
                <span class="font-bold uppercase text-xs tracking-widest whitespace-nowrap">Sort By</span>
                <div class="flex flex-wrap gap-2">
                  <button type="button" onclick="updateSort('departure')" class="px-4 py-2 border-2 border-black font-bold text-xs uppercase ${state.searchFilters.sortBy === 'departure' ? 'bg-[#ff0000] text-white' : 'bg-white hover:bg-slate-100'}">Departure</button>
                  <button type="button" onclick="updateSort('arrival')" class="px-4 py-2 border-2 border-black font-bold text-xs uppercase ${state.searchFilters.sortBy === 'arrival' ? 'bg-[#ff0000] text-white' : 'bg-white hover:bg-slate-100'}">Arrival</button>
                  <button type="button" onclick="updateSort('price')" class="px-4 py-2 border-2 border-black font-bold text-xs uppercase ${state.searchFilters.sortBy === 'price' ? 'bg-[#ff0000] text-white' : 'bg-white hover:bg-slate-100'}">Price</button>
                  <button type="button" onclick="updateSort('id')" class="px-4 py-2 border-2 border-black font-bold text-xs uppercase ${state.searchFilters.sortBy === 'id' ? 'bg-[#ff0000] text-white' : 'bg-white hover:bg-slate-100'}">Train No.</button>
                </div>
              </div>
            </div>
            <div class="lg:col-span-1">
              <button type="submit" class="w-full bg-[#ff0000] text-white p-4 font-black uppercase tracking-widest hover:bg-black transition-all border-4 border-black">
                Search Routes
              </button>
            </div>
          </form>
        </div>
      </section>

      <section>
        <div class="flex items-end justify-between mb-8">
          <div class="bg-black text-white px-6 py-2 border-4 border-black">
            <span class="font-bold uppercase tracking-widest">${sortedTrains.length} Results Found</span>
          </div>
        </div>
        <div class="overflow-x-auto border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <table class="w-full text-left bg-white border-collapse">
            <thead>
              <tr class="bg-[#ffcc00] text-black border-b-4 border-black">
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Train No.</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Service Name</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Source</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Destination</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Dep. Time</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Arr. Time</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Price</th>
                <th class="p-4 font-black uppercase text-sm border-r-2 border-black">Status</th>
                <th class="p-4 font-black uppercase text-sm">Action</th>
              </tr>
            </thead>
            <tbody class="font-medium">
              ${sortedTrains.map((train, i) => `
                <tr class="border-b-2 border-black hover:bg-[#ff0000]/10 transition-colors">
                  <td class="p-4 border-r-2 border-black font-bold">${train.id}</td>
                  <td class="p-4 border-r-2 border-black">${train.name}</td>
                  <td class="p-4 border-r-2 border-black">${train.source}</td>
                  <td class="p-4 border-r-2 border-black">${train.destination}</td>
                  <td class="p-4 border-r-2 border-black">${train.departure}</td>
                  <td class="p-4 border-r-2 border-black">${train.arrival}</td>
                  <td class="p-4 border-r-2 border-black">₹${train.price}</td>
                  <td class="p-4 border-r-2 border-black">
                    <span class="px-3 py-1 text-xs font-bold uppercase border-2 border-black text-white ${
                      train.status === 'On Time' ? 'bg-green-500' : train.status === 'Delayed' ? 'bg-[#ff0000]' : 'bg-slate-400'
                    }">
                      ${train.status}
                    </span>
                  </td>
                  <td class="p-4">
                    <button 
                      onclick="selectTrain('${train.id}')"
                      class="bg-black text-white px-4 py-2 font-black uppercase text-xs border-2 border-black hover:bg-[#ff0000] transition-colors"
                    >
                      Book
                    </button>
                  </td>
                </tr>
              `).join('')}
              ${sortedTrains.length === 0 ? `
                <tr>
                  <td colspan="9" class="p-12 text-center font-black uppercase text-slate-400">
                    No trains found for this route. Try another search.
                  </td>
                </tr>
              ` : ''}
            </tbody>
          </table>
        </div>
      </section>

      <section class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-[#0055ff] text-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 class="text-2xl font-black uppercase mb-4 leading-none">Modernist Comfort</h3>
          <p class="font-medium opacity-90 mb-6">Experience the geometry of travel. Form follows function in our premium cabins.</p>
          <div class="w-full h-32 bg-white/20 border-4 border-black flex items-center justify-center">
            <i data-lucide="armchair" size="48"></i>
          </div>
        </div>
        <div class="bg-[#ffcc00] text-black p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 class="text-2xl font-black uppercase mb-4 leading-none">Precise Timing</h3>
          <p class="font-medium opacity-90 mb-6">Engineered for the modern era. Our network ensures synchronicity across the grid.</p>
          <div class="w-full h-32 bg-black/10 border-4 border-black flex items-center justify-center">
            <i data-lucide="clock" size="48"></i>
          </div>
        </div>
        <div class="bg-[#ff0000] text-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 class="text-2xl font-black uppercase mb-4 leading-none">Smart Network</h3>
          <p class="font-medium opacity-90 mb-6">Seamlessly connecting the hubs of innovation. Your journey redefined by design.</p>
          <div class="w-full h-32 bg-white/20 border-4 border-black flex items-center justify-center">
            <i data-lucide="network" size="48"></i>
          </div>
        </div>
      </section>
    </div>
  `;
}

function BookingTemplate() {
  const selectedTrain = state.selectedTrain;
  
  return `
    <div class="max-w-[1200px] mx-auto p-6 md:p-12 animate-fade-in">
      <header class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b-8 border-black pb-8 animate-slide-up">
        <div>
          <h1 class="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase">
            Bauhaus<br/><span class="text-[#ff0000]">Express</span>
          </h1>
          <p class="mt-4 text-xl font-bold uppercase tracking-widest text-slate-700">Form follows function • Travel follows Form</p>
        </div>
        <div class="flex gap-4">
          <div class="w-16 h-16 bg-[#ff0000] border-4 border-black"></div>
          <div class="w-16 h-16 bg-[#ffcc00] border-4 border-black"></div>
          <div class="w-16 h-16 bg-[#0055ff] border-4 border-black"></div>
        </div>
      </header>
      <main class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section class="lg:col-span-7">
          <div class="border-4 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h2 class="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-2 inline-block">Passenger Registry</h2>
            <form id="booking-form" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">Full Name</label>
                  <input name="name" class="bauhaus-input" placeholder="W. GROPIUS" type="text" required />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="flex flex-col gap-2">
                    <label class="text-sm font-bold uppercase">Age</label>
                    <input name="age" class="bauhaus-input" placeholder="45" type="number" />
                  </div>
                  <div class="flex flex-col gap-2">
                    <label class="text-sm font-bold uppercase">Gender</label>
                    <select name="gender" class="bauhaus-input">
                      <option value="M">M</option>
                      <option value="F">F</option>
                      <option value="X">X</option>
                    </select>
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">Train No.</label>
                  <input class="bauhaus-input" value="${selectedTrain?.id || ''}" readonly disabled />
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">From</label>
                  <input class="bauhaus-input" value="${selectedTrain?.source || ''}" readonly disabled />
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">To</label>
                  <input class="bauhaus-input" value="${selectedTrain?.destination || ''}" readonly disabled />
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">Class</label>
                  <select class="bauhaus-input">
                    <option>FIRST TIER AC</option>
                    <option>SECOND TIER AC</option>
                    <option>SLEEPER</option>
                    <option>GENERAL</option>
                  </select>
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">Seat Pref</label>
                  <select class="bauhaus-input">
                    <option>WINDOW</option>
                    <option>AISLE</option>
                    <option>MIDDLE</option>
                  </select>
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm font-bold uppercase">Qty</label>
                  <input class="bauhaus-input" type="number" value="1"/>
                </div>
              </div>
              <button 
                type="submit"
                class="w-full bg-[#ff0000] text-white font-black text-2xl py-6 uppercase hover:bg-black transition-colors border-4 border-black"
                ${!selectedTrain ? 'disabled' : ''}
              >
                Confirm Journey
              </button>
              ${!selectedTrain ? `
                <p class="text-center text-[#ff0000] font-bold uppercase text-xs">Please select a train from the search screen first.</p>
              ` : ''}
            </form>
          </div>
        </section>
        <aside class="lg:col-span-5 space-y-8">
          <div id="booking-result">
            <div class="border-4 border-black bg-slate-100 p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black/40 flex flex-col items-center justify-center min-h-[300px]">
              <i data-lucide="ticket" size="64" class="mb-4 opacity-20"></i>
              <p class="font-black uppercase text-center">No active booking session</p>
            </div>
          </div>
          <div class="border-4 border-black bg-[#0055ff] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white">
            <h2 class="text-xl font-black uppercase mb-6">Queue Visualization</h2>
            <div class="relative h-24 flex items-center gap-2 overflow-hidden border-2 border-white p-2">
              <div class="flex items-center gap-3 animate-marquee whitespace-nowrap">
                ${['P1', 'P2', 'YOU', 'P4', 'P5', 'P6', 'P7'].map((p, i) => `
                  <div class="w-12 h-14 border-2 border-white flex items-center justify-center font-bold ${
                    p === 'YOU' ? 'bg-[#ff0000]' : p === 'P4' ? 'bg-[#ffcc00] text-black' : 'bg-black'
                  }">
                    ${p}
                  </div>
                `).join('')}
                ${['P1', 'P2', 'YOU', 'P4', 'P5', 'P6', 'P7'].map((p, i) => `
                  <div class="w-12 h-14 border-2 border-white flex items-center justify-center font-bold ${
                    p === 'YOU' ? 'bg-[#ff0000]' : p === 'P4' ? 'bg-[#ffcc00] text-black' : 'bg-black'
                  }">
                    ${p}
                  </div>
                `).join('')}
              </div>
            </div>
            <p class="mt-4 text-xs font-bold uppercase tracking-widest text-white/80 italic text-center">Geometric Progression of Wait Time</p>
          </div>
        </aside>
      </main>
    </div>
  `;
}

function RetrievalTemplate() {
  return `
    <div class="max-w-6xl mx-auto px-6 py-12 lg:px-20 animate-fade-in">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section class="lg:col-span-5 flex flex-col gap-8 animate-slide-up">
          <div>
            <h1 class="text-6xl font-black leading-none tracking-tighter uppercase mb-4">Ticket<br/><span class="text-[#ff0000]">Retrieval</span></h1>
            <p class="text-lg font-medium opacity-80 uppercase tracking-tight">Enter your travel credentials to access your journey details.</p>
          </div>
          <div class="flex flex-col gap-6 bg-slate-100 p-8 border-l-8 border-[#ff0000]">
            <div class="flex flex-col gap-2">
              <label class="text-xs font-black uppercase tracking-widest">PNR Number</label>
              <input id="pnr-input" class="bauhaus-input text-xl" placeholder="10-DIGIT NUMBER" type="text" />
            </div>
            <div class="flex flex-col gap-2">
              <label class="text-xs font-black uppercase tracking-widest">Passenger Last Name</label>
              <input class="bauhaus-input text-xl" placeholder="OPTIONAL" type="text"/>
            </div>
            <button 
              onclick="searchPNR()"
              class="w-full bg-[#ff0000] text-white py-5 text-xl font-black uppercase tracking-widest hover:bg-black transition-all"
            >
              Search Journey
            </button>
            <p id="retrieval-error" class="text-[#ff0000] font-bold uppercase text-xs text-center hidden"></p>
          </div>
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-[#ff0000]"></div>
            <div class="w-12 h-12 rounded-full bg-black"></div>
            <div class="w-12 h-12 rounded-full border-4 border-black"></div>
          </div>
        </section>
        <section id="retrieval-result" class="lg:col-span-7">
          <div class="border-4 border-black bg-slate-50 h-full flex flex-col items-center justify-center p-12 text-center opacity-30">
            <i data-lucide="ticket" size="120" class="mb-8"></i>
            <h2 class="text-3xl font-black uppercase">No Journey Selected</h2>
            <p class="font-bold uppercase tracking-widest mt-4">Enter PNR to visualize your route</p>
          </div>
        </section>
      </div>
    </div>
  `;
}

function VisualizerTemplate() {
  const colors = ['#ff0000', '#0055ff', '#ffcc00'];
  
  return `
    <div class="p-6 lg:p-12 bauhaus-grid animate-fade-in">
      <section class="flex flex-col lg:flex-row justify-between items-start gap-8 border-b-4 border-black pb-12 mb-12 animate-slide-up">
        <div class="max-w-2xl">
          <h1 class="text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-6">
            Data <span class="text-[#ff0000]">Structures</span> <br/>
            <span class="bg-[#0055ff] text-white px-4">In Motion</span>
          </h1>
          <p class="text-xl font-medium max-w-lg leading-relaxed text-slate-700">
            An experimental laboratory for visualizing complex computational logic through the lens of geometric abstraction.
          </p>
        </div>
        <div class="flex flex-col gap-4 w-full lg:w-auto">
          <div class="flex gap-2">
            <button 
              onclick="runSort()"
              id="sort-btn"
              class="flex-1 bg-[#ff0000] text-white text-xl font-black uppercase px-8 py-6 border-4 border-black hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
            >
              Bubble Sort
            </button>
            <button 
              onclick="runInsertionSort()"
              id="insertion-sort-btn"
              class="flex-1 bg-[#0055ff] text-white text-xl font-black uppercase px-8 py-6 border-4 border-black hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
            >
              Insertion Sort
            </button>
            <button 
              onclick="resetSort()"
              class="bg-white text-black text-xl font-black uppercase px-6 py-6 border-4 border-black hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <i data-lucide="rotate-ccw"></i>
            </button>
          </div>
          <div class="flex gap-4">
            <div class="flex-1 bg-white border-2 border-black p-4">
              <p class="text-[10px] uppercase font-bold text-slate-400 mb-1">Status</p>
              <p id="sort-status" class="text-sm font-black uppercase">Engine Ready</p>
            </div>
            <div class="flex-1 bg-white border-2 border-black p-4">
              <p class="text-[10px] uppercase font-bold text-slate-400 mb-1">FPS</p>
              <p class="text-sm font-black uppercase">60.00</p>
            </div>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <!-- Queue Section -->
        <section class="border-4 border-black bg-white p-6">
          <div class="flex justify-between items-center mb-6">
            <div>
              <span class="text-2xl font-black text-[#ff0000] italic">01.</span>
              <h3 class="text-2xl font-black uppercase inline ml-2">Linear Queue (FIFO)</h3>
            </div>
            <div class="flex gap-2">
              <button onclick="enqueue()" class="w-10 h-10 bg-black text-white border-2 border-black flex items-center justify-center hover:bg-[#ff0000] transition-colors"><i data-lucide="plus" size="16"></i></button>
              <button onclick="dequeue()" class="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-[#0055ff] hover:text-white transition-colors"><i data-lucide="minus" size="16"></i></button>
            </div>
          </div>
          <div class="h-32 bg-slate-50 border-2 border-black flex items-center justify-center overflow-x-auto p-4">
            <div id="queue-container" class="flex gap-2">
              ${state.visualizer.queue.map(q => `
                <div class="queue-node w-16 h-20 border-2 border-black bg-[#ffcc00] flex flex-col items-center justify-center relative animate-scale-in">
                  <span class="text-[8px] font-black uppercase opacity-40 absolute top-1">Node</span>
                  <span class="text-lg font-black">${q}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Stack Section -->
        <section class="border-4 border-black bg-white p-6">
          <div class="flex justify-between items-center mb-6">
            <div>
              <span class="text-2xl font-black text-[#0055ff] italic">02.</span>
              <h3 class="text-2xl font-black uppercase inline ml-2">Stack (LIFO)</h3>
            </div>
            <div class="flex gap-2">
              <button onclick="stackPush()" class="w-10 h-10 bg-black text-white border-2 border-black flex items-center justify-center hover:bg-[#ff0000] transition-colors"><i data-lucide="arrow-down" size="16"></i></button>
              <button onclick="stackPop()" class="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-[#0055ff] hover:text-white transition-colors"><i data-lucide="arrow-up" size="16"></i></button>
            </div>
          </div>
          <div class="h-32 bg-slate-50 border-2 border-black flex items-end justify-center p-4">
            <div id="stack-container" class="flex flex-col-reverse gap-1 items-center">
              ${state.visualizer.stack.map((s, i) => `
                <div class="stack-node w-32 h-6 border-2 border-black bg-[#ff0000] text-white flex items-center justify-center font-black text-xs animate-slide-up" style="z-index: ${100-i}">
                  ${s}
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      </div>

      <!-- Linked Lists Section -->
      <section class="border-4 border-black bg-white p-8 mb-12">
        <h3 class="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-2">Linked List Architectures</h3>
        
        <div class="space-y-12">
          <!-- Singly Linked List -->
          <div>
            <div class="flex justify-between items-center mb-4">
              <h4 class="font-black uppercase text-lg flex items-center gap-2">
                <span class="w-4 h-4 bg-[#ff0000]"></span> Singly Linked List
              </h4>
              <button onclick="addSingly()" class="bg-black text-white px-4 py-1 font-bold uppercase text-xs border-2 border-black hover:bg-[#ff0000]">Append Node</button>
            </div>
            <div class="bg-slate-50 border-2 border-black p-6 overflow-x-auto">
              <div id="singly-container" class="flex items-center">
                ${state.visualizer.singlyList.map((val, i) => `
                  <div class="flex items-center">
                    <div class="list-node w-16 h-16 border-2 border-black bg-white flex items-center justify-center font-black animate-scale-in">
                      ${val}
                    </div>
                    ${i < state.visualizer.singlyList.length - 1 ? `
                      <div class="list-arrow"><i data-lucide="arrow-right" size="20"></i></div>
                    ` : `
                      <div class="list-arrow text-slate-300"><i data-lucide="slash" size="20"></i></div>
                    `}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Doubly Linked List -->
          <div>
            <div class="flex justify-between items-center mb-4">
              <h4 class="font-black uppercase text-lg flex items-center gap-2">
                <span class="w-4 h-4 bg-[#0055ff]"></span> Doubly Linked List
              </h4>
              <button onclick="addDoubly()" class="bg-black text-white px-4 py-1 font-bold uppercase text-xs border-2 border-black hover:bg-[#0055ff]">Append Node</button>
            </div>
            <div class="bg-slate-50 border-2 border-black p-6 overflow-x-auto">
              <div id="doubly-container" class="flex items-center">
                ${state.visualizer.doublyList.map((val, i) => `
                  <div class="flex items-center">
                    <div class="list-node w-16 h-16 border-2 border-black bg-white flex items-center justify-center font-black animate-scale-in">
                      ${val}
                    </div>
                    ${i < state.visualizer.doublyList.length - 1 ? `
                      <div class="list-arrow flex flex-col gap-0">
                        <i data-lucide="arrow-right" size="14"></i>
                        <i data-lucide="arrow-left" size="14"></i>
                      </div>
                    ` : `
                      <div class="list-arrow text-slate-300"><i data-lucide="slash" size="20"></i></div>
                    `}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Circular Linked List -->
          <div>
            <div class="flex justify-between items-center mb-4">
              <h4 class="font-black uppercase text-lg flex items-center gap-2">
                <span class="w-4 h-4 bg-[#ffcc00]"></span> Circular Linked List
              </h4>
              <button onclick="addCircular()" class="bg-black text-white px-4 py-1 font-bold uppercase text-xs border-2 border-black hover:bg-[#ffcc00] hover:text-black">Append Node</button>
            </div>
            <div class="bg-slate-50 border-2 border-black p-6 overflow-x-auto relative">
              <div id="circular-container" class="flex items-center">
                ${state.visualizer.circularList.map((val, i) => `
                  <div class="flex items-center">
                    <div class="list-node w-16 h-16 border-2 border-black bg-white flex items-center justify-center font-black animate-scale-in">
                      ${val}
                    </div>
                    <div class="list-arrow"><i data-lucide="arrow-right" size="20"></i></div>
                  </div>
                `).join('')}
                <div class="flex flex-col items-center ml-2">
                  <div class="w-8 h-2 border-t-2 border-r-2 border-black"></div>
                  <div class="text-[8px] font-black uppercase">Tail to Head</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Sorting Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section class="border-4 border-black bg-white p-8">
          <h3 class="text-2xl font-black uppercase mb-8 flex items-center gap-4">
            <span class="text-[#ff0000]">03.</span> Bubble Sort
          </h3>
          <div id="sort-container" class="h-64 flex items-end gap-1 md:gap-2">
            ${state.visualizer.sortArray.map((val, i) => {
              return `<div class="sort-bar flex-1 border-2 border-black" style="height: ${val}%; background-color: ${colors[i % colors.length]}"></div>`;
            }).join('')}
          </div>
        </section>

        <section class="border-4 border-black bg-white p-8">
          <h3 class="text-2xl font-black uppercase mb-8 flex items-center gap-4">
            <span class="text-[#0055ff]">04.</span> Insertion Sort
          </h3>
          <div id="insertion-sort-container" class="h-64 flex items-end gap-1 md:gap-2">
            ${state.visualizer.insertionSortArray.map((val, i) => {
              return `<div class="insertion-sort-bar flex-1 border-2 border-black" style="height: ${val}%; background-color: ${colors[(i + 1) % colors.length]}"></div>`;
            }).join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

function AdminTemplate() {
  return `
    <div class="min-h-screen bg-black text-white p-6 md:p-12">
      <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div class="flex items-center gap-4 cursor-pointer" onclick="setScreen('home')">
          <div class="w-12 h-12 bg-[#ff0000] border-2 border-white flex items-center justify-center">
            <i data-lucide="layout-dashboard" class="text-white"></i>
          </div>
          <h1 class="text-4xl font-black uppercase tracking-tighter">Admin Control Center</h1>
        </div>
        <button onclick="setScreen('home')" class="px-6 py-3 border-2 border-white font-bold uppercase hover:bg-white hover:text-black transition-all">
          Exit Dashboard
        </button>
      </header>

      <main class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section class="lg:col-span-4 space-y-8">
          <div class="bg-[#ff0000] p-8 border-2 border-white">
            <h2 class="text-2xl font-black uppercase mb-6 flex items-center gap-3">
              <i data-lucide="plus"></i> Register New Train Unit
            </h2>
            <form id="admin-form" class="space-y-4">
              <div class="flex flex-col gap-1">
                <label class="text-[10px] font-bold uppercase opacity-80">Train Serial No.</label>
                <input name="id" class="bg-black border-2 border-white p-3 font-bold uppercase text-sm focus:outline-none focus:border-[#ffcc00]" placeholder="MAS-123" required />
              </div>
              <div class="flex flex-col gap-1">
                <label class="text-[10px] font-bold uppercase opacity-80">Unit Designation</label>
                <input name="name" class="bg-black border-2 border-white p-3 font-bold uppercase text-sm focus:outline-none focus:border-[#ffcc00]" placeholder="SUPERFAST" required />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="flex flex-col gap-1">
                  <label class="text-[10px] font-bold uppercase opacity-80">Source</label>
                  <select name="source" class="bg-black border-2 border-white p-3 font-bold uppercase text-sm focus:outline-none">
                    ${SOUTH_INDIAN_STATIONS.map(s => `<option value="${s}">${s}</option>`).join('')}
                  </select>
                </div>
                <div class="flex flex-col gap-1">
                  <label class="text-[10px] font-bold uppercase opacity-80">Destination</label>
                  <select name="destination" class="bg-black border-2 border-white p-3 font-bold uppercase text-sm focus:outline-none">
                    ${SOUTH_INDIAN_STATIONS.map(s => `<option value="${s}">${s}</option>`).join('')}
                  </select>
                </div>
              </div>
              <button type="submit" class="w-full bg-white text-black py-4 font-black uppercase tracking-widest hover:bg-[#ffcc00] transition-all mt-4">
                Confirm Unit Registration
              </button>
            </form>
          </div>
          <div class="bg-[#0055ff] p-8 border-2 border-white">
            <h2 class="text-2xl font-black uppercase mb-4">System Nodes</h2>
            <div class="flex flex-wrap gap-2">
              ${SOUTH_INDIAN_STATIONS.map(s => `
                <span class="px-3 py-1 bg-black/30 border border-white/30 text-[10px] font-bold uppercase">${s}</span>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="lg:col-span-8">
          <div class="bg-white text-black p-8 border-2 border-white">
            <h2 class="text-3xl font-black uppercase mb-8 border-b-4 border-black pb-2">Train Fleet Management</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-left">
                <thead>
                  <tr class="border-b-2 border-black">
                    <th class="p-3 font-black uppercase text-xs">ID</th>
                    <th class="p-3 font-black uppercase text-xs">Name</th>
                    <th class="p-3 font-black uppercase text-xs">Route</th>
                    <th class="p-3 font-black uppercase text-xs">Status</th>
                    <th class="p-3 font-black uppercase text-xs">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${state.trains.map(t => `
                    <tr class="border-b border-slate-200">
                      <td class="p-3 font-bold text-sm">${t.id}</td>
                      <td class="p-3 text-sm">${t.name}</td>
                      <td class="p-3 text-sm">${t.source} → ${t.destination}</td>
                      <td class="p-3">
                        <span class="px-2 py-1 bg-green-100 text-green-800 text-[10px] font-bold uppercase">${t.status}</span>
                      </td>
                      <td class="p-3">
                        <button onclick="removeTrain('${t.id}')" class="text-[#ff0000] hover:underline font-bold text-xs uppercase">Decommission</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;
}

// --- Logic Functions ---

window.setScreen = setScreen;
window.removeTrain = removeTrain;

window.selectTrain = (id) => {
  state.selectedTrain = state.trains.find(t => t.id === id);
  setScreen('booking');
};

window.enqueue = () => {
  const next = Math.floor(Math.random() * 900) + 100;
  state.visualizer.queue.push(next);
  render();
};

window.dequeue = () => {
  state.visualizer.queue.shift();
  render();
};

window.stackPush = () => {
  const next = Math.floor(Math.random() * 900) + 100;
  if (state.visualizer.stack.length < 4) {
    state.visualizer.stack.push(next);
    render();
  }
};

window.stackPop = () => {
  state.visualizer.stack.pop();
  render();
};

window.addSingly = () => {
  state.visualizer.singlyList.push(Math.floor(Math.random() * 99));
  render();
};

window.addDoubly = () => {
  state.visualizer.doublyList.push(Math.floor(Math.random() * 99));
  render();
};

window.addCircular = () => {
  state.visualizer.circularList.push(Math.floor(Math.random() * 99));
  render();
};

window.resetSort = () => {
  state.visualizer.sortArray = Array.from({ length: 15 }, () => Math.floor(Math.random() * 90) + 10);
  state.visualizer.insertionSortArray = Array.from({ length: 10 }, () => Math.floor(Math.random() * 90) + 10);
  state.visualizer.isSorting = false;
  render();
};

window.updateSort = (criteria) => {
  state.searchFilters.sortBy = criteria;
  render();
};

window.runSort = async () => {
  if (state.visualizer.isSorting) return;
  state.visualizer.isSorting = true;
  
  const btn = document.getElementById('sort-btn');
  const status = document.getElementById('sort-status');
  if (btn) btn.disabled = true;
  if (status) status.innerText = 'Processing Bubble Sort';

  let arr = [...state.visualizer.sortArray];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        state.visualizer.sortArray = [...arr];
        updateSortBars();
        await new Promise(r => setTimeout(r, 50));
      }
    }
  }
  
  state.visualizer.isSorting = false;
  if (btn) btn.disabled = false;
  if (status) status.innerText = 'Engine Ready';
};

window.runInsertionSort = async () => {
  if (state.visualizer.isSorting) return;
  state.visualizer.isSorting = true;
  
  const btn = document.getElementById('insertion-sort-btn');
  const status = document.getElementById('sort-status');
  if (btn) btn.disabled = true;
  if (status) status.innerText = 'Processing Insertion Sort';

  let arr = [...state.visualizer.insertionSortArray];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
      state.visualizer.insertionSortArray = [...arr];
      updateInsertionSortBars();
      await new Promise(r => setTimeout(r, 100));
    }
    arr[j + 1] = key;
    state.visualizer.insertionSortArray = [...arr];
    updateInsertionSortBars();
    await new Promise(r => setTimeout(r, 100));
  }
  
  state.visualizer.isSorting = false;
  if (btn) btn.disabled = false;
  if (status) status.innerText = 'Engine Ready';
};

function updateSortBars() {
  const container = document.getElementById('sort-container');
  if (!container) return;
  
  const colors = ['#ff0000', '#0055ff', '#ffcc00'];
  
  container.innerHTML = state.visualizer.sortArray.map((val, i) => `
    <div class="sort-bar flex-1 border-2 border-black" style="height: ${val}%; background-color: ${colors[i % colors.length]}"></div>
  `).join('');
}

function updateInsertionSortBars() {
  const container = document.getElementById('insertion-sort-container');
  if (!container) return;
  
  const colors = ['#ff0000', '#0055ff', '#ffcc00'];
  
  container.innerHTML = state.visualizer.insertionSortArray.map((val, i) => `
    <div class="insertion-sort-bar flex-1 border-2 border-black" style="height: ${val}%; background-color: ${colors[(i + 1) % colors.length]}"></div>
  `).join('');
}

window.searchPNR = () => {
  const input = document.getElementById('pnr-input');
  const error = document.getElementById('retrieval-error');
  const result = document.getElementById('retrieval-result');
  
  if (!input || !error || !result) return;
  
  const pnr = input.value;
  const booking = state.bookings.find(b => b.pnr === pnr);
  
  if (booking) {
    error.classList.add('hidden');
    result.innerHTML = `
      <div class="border-4 border-black flex flex-col">
        <div class="bg-black text-white p-6 flex justify-between items-center">
          <span class="text-sm font-black uppercase tracking-widest">Current Status</span>
          <div class="flex items-center gap-3">
            <span class="text-2xl font-black uppercase">${booking.status}</span>
            <div class="w-6 h-6 bg-[#ff0000] rounded-full ring-4 ring-white/20"></div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2">
          <div class="border-b-2 border-r-0 md:border-r-2 border-black p-8">
            <p class="text-xs font-black uppercase tracking-widest opacity-60 mb-2">Train Details</p>
            <h3 class="text-3xl font-black leading-none uppercase">${booking.trainId} - ${booking.trainName}</h3>
            <div class="mt-6 flex flex-col gap-1">
              <p class="font-bold text-lg uppercase">${booking.source}</p>
              <i data-lucide="chevron-right" class="rotate-90 md:rotate-0"></i>
              <p class="font-bold text-lg uppercase">${booking.destination}</p>
            </div>
          </div>
          <div class="border-b-2 border-black p-8 flex flex-col justify-center">
            <div class="grid grid-cols-2 gap-8">
              <div>
                <p class="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Coach</p>
                <p class="text-4xl font-black uppercase">S1</p>
              </div>
              <div>
                <p class="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Seat</p>
                <p class="text-4xl font-black uppercase">${booking.seat}</p>
              </div>
              <div>
                <p class="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Class</p>
                <p class="text-xl font-black uppercase">Sleeper</p>
              </div>
              <div>
                <p class="text-xs font-black uppercase tracking-widest opacity-60 mb-1">Date</p>
                <p class="text-xl font-black uppercase">${booking.date}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="relative h-48 bg-slate-200 overflow-hidden flex items-center justify-center">
          <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(circle at 2px 2px, black 1px, transparent 0); background-size: 20px 20px"></div>
          <div class="relative w-full px-12 flex justify-between items-center">
            <div class="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <div class="w-4 h-4 bg-[#ff0000] rounded-full"></div>
            </div>
            <div class="h-1 flex-1 bg-black mx-2 relative">
              <div class="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#ff0000] border-2 border-white"></div>
            </div>
            <div class="w-10 h-10 border-4 border-black rounded-full"></div>
          </div>
          <p class="absolute bottom-4 text-[10px] font-black uppercase tracking-[0.5em] opacity-40">Dynamic Journey Mapping v1.0</p>
        </div>
        <div class="flex flex-wrap border-t-2 border-black">
          <button class="flex-1 min-w-[200px] p-6 text-sm font-black uppercase tracking-widest border-r-2 border-black hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2">
            <i data-lucide="download" size="18"></i> Download PDF
          </button>
          <button class="flex-1 min-w-[200px] p-6 text-sm font-black uppercase tracking-widest hover:bg-[#ff0000] hover:text-white transition-all flex items-center justify-center gap-2">
            <i data-lucide="share-2" size="18"></i> Share Journey
          </button>
        </div>
      </div>
    `;
    lucide.createIcons();
  } else {
    error.innerText = 'No booking found with this PNR.';
    error.classList.remove('hidden');
    result.innerHTML = `
      <div class="border-4 border-black bg-slate-50 h-full flex flex-col items-center justify-center p-12 text-center opacity-30">
        <i data-lucide="ticket" size="120" class="mb-8"></i>
        <h2 class="text-3xl font-black uppercase">No Journey Selected</h2>
        <p class="font-bold uppercase tracking-widest mt-4">Enter PNR to visualize your route</p>
      </div>
    `;
    lucide.createIcons();
  }
};

// --- Rendering ---

function render() {
  const headerRoot = document.getElementById('header-root');
  const mainRoot = document.getElementById('main-root');
  const footerRoot = document.getElementById('footer-root');

  headerRoot.innerHTML = HeaderTemplate();
  footerRoot.innerHTML = FooterTemplate();

  switch (state.currentScreen) {
    case 'home':
      mainRoot.innerHTML = HomeTemplate();
      break;
    case 'search':
      mainRoot.innerHTML = SearchTemplate();
      attachSearchListeners();
      break;
    case 'booking':
      mainRoot.innerHTML = BookingTemplate();
      attachBookingListeners();
      break;
    case 'retrieval':
      mainRoot.innerHTML = RetrievalTemplate();
      break;
    case 'visualizer':
      mainRoot.innerHTML = VisualizerTemplate();
      break;
    case 'admin':
      mainRoot.innerHTML = AdminTemplate();
      attachAdminListeners();
      break;
    default:
      mainRoot.innerHTML = HomeTemplate();
  }

  lucide.createIcons();
}

function attachSearchListeners() {
  const form = document.getElementById('search-form');
  if (!form) return;
  form.onsubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    state.searchFilters.source = formData.get('source');
    state.searchFilters.destination = formData.get('destination');
    render();
  };
}

function attachBookingListeners() {
  const form = document.getElementById('booking-form');
  if (!form) return;
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!state.selectedTrain) return;
    
    const formData = new FormData(form);
    const name = formData.get('name');
    
    const newBooking = {
      pnr: Math.random().toString().slice(2, 12),
      passengerName: name,
      trainId: state.selectedTrain.id,
      trainName: state.selectedTrain.name,
      source: state.selectedTrain.source,
      destination: state.selectedTrain.destination,
      date: '2026-03-12',
      seat: `${Math.floor(Math.random() * 72) + 1}${['A', 'B', 'C'][Math.floor(Math.random() * 3)]}`,
      status: 'Confirmed'
    };

    addBooking(newBooking);
    
    const resultDiv = document.getElementById('booking-result');
    resultDiv.innerHTML = `
      <div class="border-4 border-black bg-[#ffcc00] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black relative overflow-hidden">
        <div class="absolute -right-8 -top-8 w-24 h-24 bg-black rotate-45"></div>
        <h2 class="text-2xl font-black uppercase mb-6 flex items-center gap-2">
          <i data-lucide="ticket" size="24"></i> Booking Confirmed
        </h2>
        <div class="space-y-4 border-t-2 border-black pt-4">
          <div class="flex justify-between items-center">
            <span class="font-bold uppercase opacity-70">PNR Reference</span>
            <span class="text-2xl font-black">${newBooking.pnr}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="font-bold uppercase opacity-70">Seat / Coach</span>
            <span class="text-2xl font-black">${newBooking.seat}</span>
          </div>
          <div class="flex justify-between items-center p-4 bg-black text-white">
            <span class="font-bold uppercase">Status</span>
            <span class="text-2xl font-black text-[#ff0000]">${newBooking.status}</span>
          </div>
        </div>
        <div class="mt-8 pt-6 border-t-4 border-dotted border-black flex justify-center">
          <div class="flex gap-1 h-12">
            ${[2,1,4,1,2,6,1,3,1,2,4,1,2,1,5].map(w => `<div class="bg-black" style="width: ${w*4}px"></div>`).join('')}
          </div>
        </div>
        <button 
          onclick="setScreen('retrieval')"
          class="w-full mt-6 bg-black text-white p-4 font-black uppercase text-sm border-2 border-black hover:bg-[#ff0000] transition-colors"
        >
          View Ticket Details
        </button>
      </div>
    `;
    lucide.createIcons();
  };
}

function attachAdminListeners() {
  const form = document.getElementById('admin-form');
  if (!form) return;
  form.onsubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const newTrain = {
      id: formData.get('id'),
      name: formData.get('name'),
      source: formData.get('source'),
      destination: formData.get('destination'),
      departure: '10:00',
      arrival: '18:00',
      duration: '8h 00m',
      status: 'On Time',
      price: 500
    };
    addTrain(newTrain);
  };
}

// --- Initial Render ---
document.addEventListener('DOMContentLoaded', () => {
  render();
});
