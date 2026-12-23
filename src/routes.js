const images = [
  {
    "source": "https://commons.wikimedia.org/wiki/File:Landscape_of_Shimla_,_Himachal_Pradesh.jpg",
    "author": "Navneet Sharma",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Landscape of Shimla , Himachal Pradesh",
    "alt": "Shimla hillside",
    "file": "trips/route-0.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:The_Golden_Temple_of_Amrithsar_7.jpg",
    "author": "Shagil Kannur",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "The Golden Temple of Amrithsar 7",
    "alt": "Golden Temple in Amritsar",
    "file": "trips/route-1.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Munnar_Tea_Plantations-IMG_20250321_093255.jpg",
    "author": "Rainer Halama",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Munnar Tea Plantations-IMG 20250321 093255",
    "alt": "Tea gardens in Munnar",
    "file": "trips/route-2.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Gulmarg_gondola.JPG",
    "author": "Arup1981",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Gulmarg gondola",
    "alt": "Gulmarg gondola",
    "file": "trips/route-3.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:NohKaLikai_Falls_V2_Wiki.jpg",
    "author": "Vikramjit Kakati",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "NohKaLikai Falls V2 Wiki",
    "alt": "Nohkalikai Falls near Cherrapunji",
    "file": "trips/route-4.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Havelock_Island,_Tropical_beach_and_tree,_Andaman_Islands.jpg",
    "author": "Vyacheslav Argenberg",
    "license": "https://creativecommons.org/licenses/by/4.0",
    "name": "Havelock Island, Tropical beach and tree, Andaman Islands",
    "alt": "Beach on Havelock Island",
    "file": "trips/route-5.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Varanasi_Munshi_Ghat3.jpg",
    "author": "Marcin Białek",
    "license": "https://creativecommons.org/licenses/by-sa/3.0",
    "name": "Varanasi Munshi Ghat3",
    "alt": "Munshi Ghat in Varanasi",
    "file": "trips/route-6.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Udaipur_Lake_India.JPG",
    "author": "Uri Sittan Tripo",
    "license": "https://creativecommons.org/licenses/by-sa/3.0",
    "name": "Udaipur Lake India",
    "alt": "Lake Pichola, Udaipur",
    "file": "trips/route-7.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Trayambakeshwar_Temple_VK.jpg",
    "author": "VK1983",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Trayambakeshwar Temple VK",
    "alt": "Temple by the Ganga in Rishikesh",
    "file": "trips/route-8.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Dhauladhar_view_on_the_way_to_solang_valley.jpg",
    "author": "Gayatri Priyadarshini",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Dhauladhar view on the way to solang valley",
    "alt": "Mountain view on the road to Solang Valley",
    "file": "trips/route-9.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Marina_Bay_Singapore-3499.jpg",
    "author": "Bijay Chaurasia",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Marina Bay Singapore-3499",
    "alt": "Singapore’s Marina Bay at night",
    "file": "trips/route-10.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_(cropped).jpg",
    "author": "Tim Reckmann from Hamm, Deutschland",
    "license": "https://creativecommons.org/licenses/by-sa/3.0",
    "name": "Dubai Skyline mit Burj Khalifa (cropped)",
    "alt": "Dubai skyline and Burj Khalifa",
    "file": "trips/route-11.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Petronas_Panorama_II_(4to3).jpg",
    "author": "Someformofhuman",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Petronas Panorama II (4to3)",
    "alt": "Petronas Towers in Kuala Lumpur",
    "file": "trips/route-12.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Galle_Fort.jpg",
    "author": "Rovin Shanila",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Galle Fort",
    "alt": "Galle Fort",
    "file": "trips/route-13.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Dal_lake_at_sunset.jpg",
    "author": "Vikrant",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Dal lake at sunset",
    "alt": "Sunset on Dal Lake",
    "file": "trips/route-14.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Beauty_of_Sigiriya_by_Binuka.jpg",
    "author": "Binuka poojan",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Beauty of Sigiriya by Binuka",
    "alt": "Sigiriya rock fortress",
    "file": "trips/route-15.webp"
  },
  {
    "source": "https://commons.wikimedia.org/wiki/File:Umiam_Lake_by_Dr_Vikramjit_Kakati.jpg",
    "author": "Dr Vikramjit Kakati",
    "license": "https://creativecommons.org/licenses/by-sa/4.0",
    "name": "Umiam Lake by Dr Vikramjit Kakati",
    "alt": "Umiam Lake in Meghalaya",
    "file": "trips/route-16.webp"
  }
];
export const routes = [
  [
    "Himachal Pradesh",
    "Shimla to the Parvati Valley",
    "Group",
    "March–June",
    "Delhi / Shimla / Kufri / Manali / Solang / Kullu / Kasol / Delhi",
    [
      "Meet in Delhi and take the hill road to Shimla. Settle in for the night after a walk along the Ridge.",
      "Spend the morning around Kufri and Fagu. Return to Shimla for Christ Church and Mall Road before boarding the overnight transfer to Manali.",
      "Rest after arrival. Visit Vashisht, the cedar woods around Hadimba Temple and the cafés of Old Manali. Stay in Manali.",
      "Take a day trip to Solang Valley. Add Sissu via the Atal Tunnel if the road is open, then return to Manali.",
      "Check out early. Follow the Beas to Kullu and turn into the Parvati Valley for lunch and a market walk in Kasol. Travel overnight to Delhi.",
      "Arrive in Delhi and continue home. Keep a buffer before any connecting train or flight."
    ],
    0
  ],
  [
    "Himachal Pradesh",
    "From the Ridge to the Golden Temple",
    "Group",
    "April–June",
    "Delhi / Shimla / Kufri / Manali / Kullu / Kangra / Khajjiar / Dalhousie / Amritsar / Delhi",
    [
      "Leave Delhi in the morning and spend the first evening and night in Shimla.",
      "Drive to Kufri and stop at Green Valley on the way back. Walk from Christ Church to Scandal Point before the overnight drive to Manali.",
      "After resting in Manali, choose a walk towards Jogini Falls or a slower visit to Vashisht. End the day at Hadimba Temple.",
      "Head to Solang Valley. If conditions permit, continue through the Atal Tunnel to Sissu. Return to Manali for the night.",
      "Break the drive west in Kullu for a riverside lunch. Continue to the Kangra Valley for an overnight stay.",
      "Visit Chamunda Devi Temple early. Stop at the Khajjiar meadow on the way to Dalhousie and spend the night there.",
      "Start early for Amritsar. Prioritise the Golden Temple and choose either Jallianwala Bagh or the Attari border ceremony if timing permits. Board the overnight transfer to Delhi.",
      "Reach Delhi in the morning. Arrange onward travel after the confirmed drop time."
    ],
    1
  ],
  [
    "Kerala",
    "Tea estates to the backwaters",
    "Couple",
    "October–February",
    "Kochi / Munnar / Thekkady / Alleppey / Kochi",
    [
      "Drive from Kochi to Munnar with time for tea and a viewpoint stop.",
      "Start early for Mattupetty Dam and Echo Point, then visit a tea estate or museum before dinner in Munnar.",
      "Continue to Thekkady for a spice garden tour and a local cooking demonstration by arrangement.",
      "Travel to Alappuzha for an afternoon canal cruise. Choose a houseboat or a shore stay when requesting a quote.",
      "Return to Kochi after breakfast for a late afternoon flight."
    ],
    2
  ],
  [
    "Jammu & Kashmir",
    "Orchards and alpine meadows",
    "Private",
    "April–June",
    "Srinagar / Gulmarg / Sonamarg / Pahalgam / Srinagar",
    [
      "Settle into Srinagar and ask for a sunset shikara ride on Dal Lake.",
      "Explore the Mughal gardens and stop for kahwa in the old city.",
      "Take a day trip to Gulmarg. Reserve the gondola separately if desired.",
      "Follow the Sind Valley to Sonamarg for meadow views and return to Srinagar.",
      "Head to Pahalgam via the saffron fields around Pampore.",
      "Explore Aru or Betaab Valley by local taxi, then spend another night in Pahalgam.",
      "Drive back to Srinagar with time for the airport transfer."
    ],
    3
  ],
  [
    "Meghalaya",
    "Waterfalls without the long treks",
    "Private",
    "October–November",
    "Guwahati / Shillong / Cherrapunji / Dawki / Shillong / Guwahati",
    [
      "Stop above Umiam Lake on the way from Guwahati to Shillong.",
      "Choose between the Don Bosco Museum and Ward’s Lake, then visit the cathedral.",
      "Pause at Mawkdok Valley on the road to Sohra, also called Cherrapunji.",
      "Visit the Nohkalikai viewpoint and Thangkharang Park. Ask for step-free alternatives where needed.",
      "Leave early for Dawki, weather permitting. Return to Shillong via the village of Mawlynnong if time allows.",
      "Head to Guwahati after breakfast and allow a traffic buffer before your flight."
    ],
    4
  ],
  [
    "Andaman & Nicobar",
    "Two islands and a sunset",
    "Couple",
    "November–April",
    "Port Blair / Havelock / Neil Island / Port Blair",
    [
      "Start in Sri Vijaya Puram (Port Blair) with a visit to Cellular Jail if arrival time allows.",
      "Catch a ferry to Swaraj Dweep (Havelock) for sunset at Radhanagar Beach.",
      "Choose a guided snorkelling outing at Elephant Beach or a quiet resort morning.",
      "Continue by ferry to Neil Island. Plan the natural bridge around low tide and finish at Laxmanpur Beach for sunset.",
      "Spend the morning at Bharatpur Beach and return to Port Blair by ferry before your flight day.",
      "Leave for the airport after breakfast. Ferry schedules may change with sea conditions."
    ],
    5
  ],
  [
    "Uttar Pradesh",
    "Temple towns along the Ganga",
    "Pilgrimage",
    "October–March",
    "Mathura / Vrindavan / Agra / Ayodhya / Prayagraj / Varanasi",
    [
      "Start in Mathura and spend the evening in Vrindavan.",
      "Visit the temples early, then travel to Agra for Agra Fort.",
      "See the Taj Mahal if open, then set aside the rest of the day for travel to Ayodhya.",
      "Allow time for darshan and a quiet evening beside the Sarayu.",
      "Break the journey to Varanasi with a stop at the Sangam in Prayagraj.",
      "Explore the ghats at dawn and finish with evening aarti.",
      "Visit Sarnath if time allows before leaving Varanasi."
    ],
    6
  ],
  [
    "Rajasthan",
    "Lake Pichola to the Aravallis",
    "Couple",
    "October–March",
    "Udaipur / Mount Abu / Abu Road",
    [
      "Walk the lakeside lanes of Udaipur and watch the evening lights from Ambrai Ghat.",
      "Explore City Palace and the old markets. Choose an evening boat ride on Lake Pichola.",
      "Drive to Mount Abu and spend the afternoon near Nakki Lake.",
      "Visit the Dilwara temples during visitor hours before the transfer to Abu Road."
    ],
    7
  ],
  [
    "Uttarakhand",
    "Ganga evenings and hill mornings",
    "Solo",
    "March–April",
    "Dehradun / Mussoorie / Rishikesh / Haridwar",
    [
      "Meet in Dehradun and drive to Mussoorie for an evening on Camel’s Back Road.",
      "Spend the day in Landour, with a bakery stop and a walk around the old lanes.",
      "Descend to Rishikesh in time for the evening aarti at Triveni Ghat.",
      "Take a morning yoga class or a riverside walk before continuing to Haridwar."
    ],
    8
  ],
  [
    "Himachal Pradesh",
    "A week for two in the hills",
    "Couple",
    "March–June",
    "Delhi / Shimla / Kufri / Kullu / Manali / Solang / Delhi",
    [
      "Drive up from Delhi to Shimla and book a quiet dinner near your hotel.",
      "Spend the morning in Kufri, then explore the Ridge and Mall Road together. Stay a second night in Shimla.",
      "Follow the Beas through Kullu to Manali. Keep the evening free after the drive.",
      "Spend the day around Solang. If the mountain road is open, ask about a detour to Sissu before returning to Manali.",
      "Start at Vashisht and walk towards Jogini Falls with a local guide, or enjoy a leisurely café lunch. Stay in Manali.",
      "Check out and visit Hadimba Temple and Van Vihar. Pick up souvenirs on Mall Road before travelling overnight to Delhi.",
      "Arrive in Delhi and connect with your onward journey."
    ],
    9
  ],
  [
    "Singapore",
    "Marina Bay lights and Sentosa",
    "Private",
    "February–April",
    "Changi / Chinatown / Marina Bay / Sentosa / Changi",
    [
      "Transfer from Changi and settle into your hotel. Keep the evening open for a first taste of Singapore at a hawker centre.",
      "Explore Chinatown and the Civic District before walking the waterfront near the Merlion. Visit the Flower Dome and stay for the evening lights at Gardens by the Bay.",
      "Take the cable car to Sentosa if available. Choose an attraction and allow time for the beach before the evening show.",
      "Check out after breakfast and leave time to explore Jewel before your flight."
    ],
    10
  ],
  [
    "United Arab Emirates",
    "Creek crossings and desert evenings",
    "Group",
    "November–March",
    "Dubai / Downtown Dubai / Abu Dhabi / Dubai",
    [
      "Arrive in Dubai and settle in. Ask about a dinner cruise if your flight lands early.",
      "Explore the city before continuing to Dubai Mall. Reserve a timed Burj Khalifa visit for views over Downtown.",
      "Spend the day in Abu Dhabi visiting the Sheikh Zayed Grand Mosque and the Corniche. Return to Dubai.",
      "Enjoy a free morning, followed by an optional afternoon desert safari and evening meal.",
      "Pair Miracle Garden with Global Village when both are in season. Otherwise take an abra across Dubai Creek and explore the souks.",
      "Check out and transfer to the airport after breakfast."
    ],
    11
  ],
  [
    "Malaysia",
    "City markets and highland air",
    "Private",
    "June–August",
    "Kuala Lumpur / Batu Caves / Genting Highlands / Kuala Lumpur",
    [
      "Arrive in Kuala Lumpur and explore KLCC Park at dusk.",
      "Leave early for Batu Caves and continue towards Genting Highlands for a cable car ride if operating.",
      "See the Petronas Towers on a city tour, then visit Central Market and Merdeka Square before dinner on Jalan Alor.",
      "Take a final café break before your airport transfer."
    ],
    12
  ],
  [
    "Sri Lanka",
    "From the tea hills to the coast",
    "Couple",
    "January–March",
    "Colombo / Kandy / Nuwara Eliya / Ella / Galle / Bentota / Colombo",
    [
      "Meet at Colombo airport and transfer to Kandy for a lakeside evening.",
      "Visit the Temple of the Tooth and explore Peradeniya’s gardens.",
      "Climb into tea country for a plantation stop and a night in Nuwara Eliya.",
      "Travel to Ella by road or reserved train, depending on availability.",
      "Set off early for Galle and spend the evening inside the fort.",
      "Follow the coast to Bentota for a relaxed beach afternoon.",
      "Return to Colombo with a generous buffer for your flight."
    ],
    13
  ],
  [
    "Jammu & Kashmir",
    "From Vaishno Devi to Amritsar",
    "Group",
    "April–June",
    "Delhi / Katra / Srinagar / Sonamarg / Gulmarg / Pahalgam / Amritsar / Delhi",
    [
      "Leave Delhi for Katra and rest before the pilgrimage.",
      "Set aside the day for Vaishno Devi darshan, returning to Katra for the night. Confirm registration before departure.",
      "Drive to Srinagar. If you arrive before sunset, ask for a shikara ride on Dal Lake.",
      "Follow the Sind River to Sonamarg. Spend time in the meadows before returning to Srinagar.",
      "Explore Gulmarg and reserve a gondola slot separately if desired. Return to Srinagar.",
      "Head to Pahalgam and spend the afternoon by the Lidder. Confirm the overnight halt based on the onward drive.",
      "Start early for the long journey to Amritsar. Leave the evening free to rest.",
      "Visit the Golden Temple and Jallianwala Bagh, then travel overnight to Delhi.",
      "Arrive in Delhi and continue home."
    ],
    14
  ],
  [
    "Sri Lanka",
    "Ramayana trails and the southern coast",
    "Pilgrimage",
    "January–March",
    "Colombo / Sigiriya / Dambulla / Kandy / Nuwara Eliya / Ella / Galle / Bentota / Colombo",
    [
      "Arrive at Colombo airport and settle in near the coast.",
      "Travel inland to Sigiriya. Choose a visit to the rock fortress or the Dambulla cave temples depending on arrival time. Stay near Dambulla.",
      "Continue to Kandy for a lakeside walk and the Temple of the Tooth.",
      "Follow the tea hills to Nuwara Eliya. Visit Seetha Amman Temple, associated with the Ramayana tradition.",
      "Pass through Ella and pause at Ravana Falls before the long drive to Galle.",
      "Walk the ramparts of Galle Fort early. Stop in Bentota on the return to Colombo.",
      "Allow time for breakfast and an airport transfer."
    ],
    15
  ],
  [
    "Rajasthan",
    "A weekend between two lakes",
    "Private",
    "October–March",
    "Udaipur / Mount Abu / Udaipur",
    [
      "Start early from Udaipur for Mount Abu. Visit the Dilwara temples during public hours and stroll beside Nakki Lake. Return to Udaipur for the night.",
      "Explore City Palace and Jagdish Temple on foot. Finish with a boat ride on Lake Pichola if your departure time allows."
    ],
    7
  ],
  [
    "Uttar Pradesh",
    "Braj to the Sangam",
    "Pilgrimage",
    "November–February",
    "Delhi / Mathura / Vrindavan / Agra / Lucknow / Ayodhya / Varanasi / Prayagraj / Delhi",
    [
      "Depart Delhi early for Mathura. Spend the afternoon visiting temples in Vrindavan before returning to Mathura.",
      "Visit Agra on the way to Lucknow. Choose the Taj Mahal if open or Agra Fort on Fridays.",
      "Start early for Ayodhya, allowing time for darshan before continuing to Varanasi.",
      "Reserve the morning for Kashi Vishwanath and the old lanes. Find a spot near Dashashwamedh Ghat for evening aarti.",
      "Drive to Prayagraj and visit the Triveni Sangam. Leave for Delhi overnight.",
      "Reach Delhi in the morning for your onward connection."
    ],
    6
  ],
  [
    "Uttarakhand",
    "Aarti by the river, tea in the hills",
    "Group",
    "March–April",
    "Phagwara / Rishikesh / Haridwar / Dehradun / Mussoorie / Phagwara",
    [
      "Board the overnight coach from Phagwara towards Rishikesh.",
      "Rest after arrival. Visit the Ram Jhula area and Gita Bhawan, then stay in Rishikesh.",
      "Stop in Haridwar before heading to Dehradun. Choose Robber’s Cave or Sahastradhara according to the time available.",
      "Spend the day in Mussoorie. Pair Kempty Falls with a walk along Mall Road before taking the overnight coach back.",
      "Return to Phagwara in the morning."
    ],
    8
  ],
  [
    "Assam & Meghalaya",
    "Shillong hills and Kaziranga grasslands",
    "Private",
    "November–March",
    "Guwahati / Shillong / Kaziranga / Guwahati",
    [
      "Meet in Guwahati and settle in near the Brahmaputra.",
      "Drive to Shillong with a break at Umiam Lake. Spend the evening exploring Police Bazaar.",
      "Visit Ward’s Lake and the cathedral, with an afternoon stop at Elephant Falls if open.",
      "Leave the hills for the plains of Assam. Reach Kaziranga and confirm your safari slot.",
      "Join a permitted morning jeep safari if the park is open and seats are available. Return to Guwahati.",
      "Allow time for Kamakhya Temple before a late departure from Guwahati."
    ],
    16
  ]
].map(([region,title,style,season,path,days,image]) => ({
  region,title,style,season,path,days,photo:images[image],
  scope: ["Singapore","United Arab Emirates","Malaysia","Sri Lanka"].includes(region) ? "International" : "India"
}));