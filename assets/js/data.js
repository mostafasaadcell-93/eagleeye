/**
 * Eagle Eye Real Estate: site data.
 *
 * MEDIA: every photo registered once by id. src = full WebP, thumb = 1100px WebP for cards,
 * lqip = tiny blurred preview shown while it loads. All photos are stock placeholders.
 */
window.EE_MEDIA = {
  "sunset-terrace": {"src":"assets/media/sunset-terrace.webp","thumb":"assets/media/sunset-terrace-sm.webp","width":2200,"height":1182,"alt":"Covered terrace with lounge chairs at sunset over the sea","lqip":"data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBAAAPj5lGwFkVhuV2nYAP6U0D7xYcB5I7TI2Dcstiz+nkdrsVq9RAyo+VUEfYeG8aIqezqAW4A68wEWIuDfQ6TxyUhvxH4iZ1D3FMLV+4zc9P5mJRnYLhp7G9HzqD1zVv4hZZl/gTLSdE7lpVy4CcSOGiaGsdE918cWZakBi+u+gAA="},
  "sea-arch": {"src":"assets/media/sea-arch.webp","thumb":"assets/media/sea-arch-sm.webp","width":2200,"height":1181,"alt":"Living room with arched windows opening onto the sea","lqip":"data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADQAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBWABFfPRU+k/plS3kAA+3P+4NFfTP+lYwn6zZO1b2hDZvJ9wN+ifma7fY8CiCZTOUilyxyU+GReL+gdkeV+1vd8oYmWo4t+r68/4cg83U7qnYAN7hnh5IPoigZ2p9HHbDbNKGh6B20FrGzBkPu+DK4AAA=="},
  "pool-villa": {"src":"assets/media/pool-villa.webp","thumb":"assets/media/pool-villa-sm.webp","width":1920,"height":1031,"alt":"Villa with a lit pool at dusk","lqip":"data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAADwBACdASoYAA0APu1iqk2ppaQiMAgBMB2JbACdMoRwIsBxf9j/gUDhMM/XyKfOhQAA/rxtUHzB8rgRcnT7IhKst1S5sw+TGqn+7nj+bDCOFN21CYvEAA+tO+VvwMQvFWSP685ySatLMWsVsG4U9rz0d2FpnycZn/HRfQOJRk0U70VGfJbny+ApcQ75ahEwWHrBVkkAuZk44eD3ncDkjQJELmzJT8cXOIqCy23rX4sdAAAA"},
  "city-glass": {"src":"assets/media/city-glass.webp","thumb":"assets/media/city-glass-sm.webp","width":1920,"height":1031,"alt":"High-floor living room with glass walls over the city","lqip":"data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAAAQBACdASoYAA0APu1iqU2ppaOiMAgBMB2JYwCw7CIG0mv2xDHgoAtgAAD+yMtFTP5J5XePYDRxehlxVi/Jdk0GSSkt/njf3BuJELExGQcXUwRv6elUWEqdZXneHUw8KQg9pEyMitmYODnZSfSzrzjTNHwX3z4rzoyUC90rRyLk0g+T/l969i0+EpE5pbIx+EaMkZTAAAA="},
  "bright-living": {"src":"assets/media/bright-living.webp","thumb":"assets/media/bright-living-sm.webp","width":2200,"height":1182,"alt":"Bright living room with a tall window and white sofa","lqip":"data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JQBadMYdb3o0BBo4aSYTgAP7te2YTHydjrtUo7unXFQeHghHSa0KzS1sYuN82ezNzAwQcD8jD7Kgr0hCeW/xUJQ5UU/LQAplcm7St+ehIndddVYvaMs3J+0vf7x35l614tcprgWLtUquNrUSpYAAA"},
  "tower-facade": {"src":"assets/media/tower-facade.webp","thumb":"assets/media/tower-facade-sm.webp","width":1600,"height":2000,"alt":"Stone residential towers at golden hour","lqip":"data:image/webp;base64,UklGRuoAAABXRUJQVlA4IN4AAACQBQCdASoYAB4APu1ur1IppiQiqAgBMB2JZQDG9YygGSAX2Wvyu/mQEyUqBI8Yc5yOLdgaGAD3J68mJbVG8eXqaxamg912kbdbjyU3YWtevUGXRjKspxNK3DfvyQXre3hRi882+xWIPj3BNKlxEYUpL1uIvzSxiE9V15c8Ww/bSP4NHZZzwru20Y8Lr4p5txtBp3EHdyA+riuujUpffN8uQkeEATBWhfM6Hp9xifvc8haGbyzFxEaj4zyDBGAoO3wBbqXZ8qZOI2hFWqWXen1RzayPZGYSJaAaee4AAAA="},
  "glass-tower": {"src":"assets/media/glass-tower.webp","thumb":"assets/media/glass-tower-sm.webp","width":1920,"height":1440,"alt":"Glass tower seen from below","lqip":"data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAACwBQCdASoYABIAPu1orFEppaQiqAqpMB2JZACxHtCEI8LVyAdIDG+y837ox2dG+pkSPbv8h6AA/uXvDnV/61JTeYGWksVbcG1X2/jOsXnGu8TiqPM+1RQkzxQe0DF9eZv32ZIaEBh5Kk5fc6Uech6h8LbaimhvrCDxgx8sasaDpnfopkRnricyxYkzaM7qIljlgWY2GBppEb7jushTPoM3PpS7oLcgRPnthZhSgmsYLkp+RBqaMN7Nu7EXkk8+puHOyoXzc25E5iG2ulx1fJrbAAA="},
  "green-sofa": {"src":"assets/media/green-sofa.webp","thumb":"assets/media/green-sofa-sm.webp","width":1420,"height":730,"alt":"Living room with a green velvet sofa and wall panelling","lqip":"data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAwBACdASoYAAwAPu1kqU4ppaOiMAgBMB2JZwC7ACK5uRI1v2Ls1dwakQAA/si7qCbHKFe0fO+bXgitnhqTqH2OyzsA3731aygmkYmADTw4lANXPP/3RCPOv/rRT2mvm2iV0YerIfjax+/Q3uJ5DXAfhryUTZ3DyORf1vKIBoZ7vOawd6ggaogxe+PLYAAA"},
  "kitchen": {"src":"assets/media/kitchen.webp","thumb":"assets/media/kitchen-sm.webp","width":1420,"height":730,"alt":"White kitchen with an island and timber stools","lqip":"data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdAB6yJtFs2TcWRVRgAAD+WB5HfJx8M114Ah2jtpq+wNQDXPZawZg6WuOSc724H7jXQc4l84y64Pv7pJTqE5L1O+9oRVNvGqvBvTwTE2HRt8mVrZ45u1umfNNy+gVhviTjODhSIyNFudwna4EheAXdnDBnEkyBLmeMWtHMAAAA"},
  "dining": {"src":"assets/media/dining.webp","thumb":"assets/media/dining-sm.webp","width":1340,"height":740,"alt":"Dining table beside tall windows","lqip":"data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAQBACdASoYAA0APu1iqk2ppaQiMAgBMB2JYwDE2CPneYjoL3G1wYjrIAD+6uUrCEdk1OLkX4PPha8BHPLxGYXz+Zuc+Ovnwe4omJOriBDHVQXPpzoKIg/Dtsq/ghFAD/obLA3HZajBh2XCkSQE71T6O9Hj2g0jEzRLCtsud7p/olD+JsIpuAH7LRV2/2wwX4AAAA=="},
  "jungle-living": {"src":"assets/media/jungle-living.webp","thumb":"assets/media/jungle-living-sm.webp","width":1420,"height":730,"alt":"Living room with plants, art and large black-framed windows","lqip":"data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdMoABrU8IDlP0zGg1YAAAzcQonCazLyPmHktAbSkrIxImLAhAMaM4tJHUn67MJULx8sXPD8PAf2+LLkYdGBRoU5AAG/Fau/j+BZTk/+86rqfPGNzVMe7lQa2B6kMOrr5lHrZ3vXmLL55sEX7/WTsBpj7h627k5YfxM3mL2fFYAAA="},
  "boho-bedroom": {"src":"assets/media/boho-bedroom.webp","thumb":"assets/media/boho-bedroom-sm.webp","width":1800,"height":1205,"alt":"Bedroom with a timber screen and soft linen","lqip":"data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoYABAAPu1iqU2ppaOiMAgBMB2JQBOgMYJboE6rhvODGFu+UADeHfitSZdqd2U1hXVecdTpJ2pNwmHhLa2zDTWEambT5P0/ocV8DjtVXYokBDDfJkCtaw/bE9E6xjTwWi/6UX5KJv/G3DwBH8IfLafA7mb+YU8UUvQyY8COqnuZk8kp0wAAAA=="},
  "art-living": {"src":"assets/media/art-living.webp","thumb":"assets/media/art-living-sm.webp","width":1340,"height":740,"alt":"Renovated living room with framed art and plants","lqip":"data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABwBACdASoYAA0APu1iqU2ppaOiMAgBMB2JZACdAdwAs1Dfb2yRkeQbBiETAADOMITADewf1/KZ8QfHoeJXqMmh5Q7yntlj6X8ktezA9opp7Eti2/d3mN3Za4ptBe8EPsP6r5P0bR27bpBVGOuEn/iJmErthyjouVoDZ4ksm0p7rgI7gOp0TVNd+UK/BJLsufLtHCEY5gGD24gw3ohgAA=="},
  "orange-lounge": {"src":"assets/media/orange-lounge.webp","thumb":"assets/media/orange-lounge-sm.webp","width":1340,"height":740,"alt":"Living room with an orange sofa and arched mirror","lqip":"data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JZACdMoABaiAcyB+HdkkAAPsZhIKvtH/CpMuwXE8uIazugCEy6r1DHE7GWnu230TRNIfERkfsQIyRIw+hOVTriQbvpoaqWm2sPZd7jG6Dwd9vvrHQczbqAVAUce4p/5ysPukf+tPdDhWxCy2wJkEvfSEdCzeYAAA="},
  "glass-bedroom": {"src":"assets/media/glass-bedroom.webp","thumb":"assets/media/glass-bedroom-sm.webp","width":1420,"height":730,"alt":"Bedroom with a timber bed and a glass partition","lqip":"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYwAAYZ0F88Bdz7iZyG30XuQAAPa9i/3YOlnHRvT85REBsp/UTOEeHihHd18q321oDzt/R4YuzR28UDaFeLOjzDxO/uh3XpTcOjNKg/tnq6+Fp1dzgqUNjtpOFdiANbyacpD3v0HaCrzKJzwAAA=="},
  "grey-lounge": {"src":"assets/media/grey-lounge.webp","thumb":"assets/media/grey-lounge-sm.webp","width":1435,"height":745,"alt":"Open lounge with a grey sectional","lqip":"data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABwBACdASoYAAwAPu1iqU2ppaQiMAgBMB2JZQDCgywBlD0B8Wljzp/JVpK/AAD+0HJM6hOWJ5n92iLWjEjn3TPYwdLgc5Idr6hZzF0jjvC/HpH0Bnnp4loha57wgqgUFj4+yvPAx/8Qc2un69zhfY09cye9wUgQZ0zVpl1OK4ueUmoxQ4/CZCfZfqSmaz4h5VIH6HG3XQNvnIAAAAA="},
  "garden-villa": {"src":"assets/media/garden-villa.webp","thumb":"assets/media/garden-villa-sm.webp","width":1920,"height":1080,"alt":"White villa with a pool and palm trees","lqip":"data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAAAQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JbACdH8ACYinUny7fGfmmQAD+kRMdv42xuaWPTNS7Nire6iasiPH8/eINZg5rqz30+d0yeGWXH/6rQlrBiilIH/fErP2H2Y9WsErr7coEkB2WbzXaoh0IfaGvbIrFt1rkIE1NanHqf/HFKWxjp/KDtVZV1OV07ktUOhlzkyCgZeSW+PkY1CH6B+vQIAAA"},
  "modern-villa": {"src":"assets/media/modern-villa.webp","thumb":"assets/media/modern-villa-sm.webp","width":1680,"height":847,"alt":"Modern villa with timber slats among palms","lqip":"data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBACdASoYAAwAPu1kqU4ppaOiMAgBMB2JYgCdGvAAWaVuEPXtVFGL4AD+3nEjs1CYWi/EqE2Kg+yxxn5HOUkx/yyCs/lW0Vdn84tHnQW6iSqUNLpGbVM9/NrFv8e1I5AuWW4H+DWejmlanYBGFLcOCOA+d//wU6bpTG3xBtmAAA=="}
};

/**
 * MARKETS: the three countries on Eagle Eye's Instagram highlights. key is used by the filters.
 */
window.EE_MARKETS = [
  { key: "Georgia", name: "Georgia", line: "Sea-front Batumi and the capital, Tbilisi." },
  { key: "Dubai", name: "Dubai", line: "Off-plan and ready homes in the city's best-known communities." },
  { key: "Lebanon", name: "Lebanon", line: "Homes and investments at home, from Beirut to the coast." }
];

/**
 * LISTINGS: order here = order on the site.
 * Every listing below is a SAMPLE (sample: true) so the demo has something to browse: the titles,
 * prices and photos are placeholders. Replace them with Eagle Eye's real projects and units.
 *   market: one of the EE_MARKETS keys     type: "Apartment" | "Villa" | "Studio"
 *   price: USD                             area: sqm          beds: 0 for a studio
 */
window.EE_LISTINGS = [
  {
    slug: "batumi-sea-view-studio", title: "Sea-view studio in Batumi", market: "Georgia", type: "Studio",
    price: 48000, area: 32, beds: 0, location: "Batumi", sample: true,
    summary: "A 32 sqm studio with a sea view, set up for short-term rental.",
    description: "A compact sea-view studio in Batumi with an open living and sleeping space and a balcony facing the water. A typical entry-level unit for investors who want rental income from a managed apartment.",
    features: ["32 sqm", "Sea-view balcony", "Fitted kitchen", "Rental management available"],
    coverId: "sea-arch", galleryIds: ["sea-arch", "bright-living", "boho-bedroom"]
  },
  {
    slug: "dubai-marina-apartment", title: "One-bedroom apartment in Dubai Marina", market: "Dubai", type: "Apartment",
    price: 385000, area: 74, beds: 1, location: "Dubai Marina", sample: true,
    summary: "A 74 sqm one-bedroom on a high floor, with glass walls over the city.",
    description: "A high-floor one-bedroom in Dubai Marina with floor-to-ceiling glass, an open kitchen and a view over the skyline. Ready to live in or to rent out.",
    features: ["74 sqm", "1 bedroom", "High floor", "Floor-to-ceiling glass", "Open kitchen"],
    coverId: "city-glass", galleryIds: ["city-glass", "grey-lounge", "kitchen", "glass-bedroom"]
  },
  {
    slug: "batroun-sea-view-villa", title: "Sea-view villa in Batroun", market: "Lebanon", type: "Villa",
    price: 1200000, area: 380, beds: 4, location: "Batroun", sample: true,
    summary: "A 380 sqm modern villa with a pool and a terrace facing the sunset.",
    description: "A modern four-bedroom villa above the Batroun coast, with a private pool, timber-screened terraces and an open living room that looks out to sea.",
    features: ["380 sqm", "4 bedrooms", "Private pool", "Sunset terrace", "Open living room"],
    coverId: "modern-villa", galleryIds: ["modern-villa", "sunset-terrace", "bright-living", "dining"]
  },
  {
    slug: "tbilisi-city-apartment", title: "Two-bedroom apartment in Tbilisi", market: "Georgia", type: "Apartment",
    price: 96000, area: 58, beds: 2, location: "Tbilisi", sample: true,
    summary: "A 58 sqm two-bedroom in a new building, finished and furnished.",
    description: "A finished and furnished two-bedroom apartment in a new building in Tbilisi, with a bright living room, a dining corner and a fitted kitchen.",
    features: ["58 sqm", "2 bedrooms", "Finished and furnished", "New building", "Fitted kitchen"],
    coverId: "art-living", galleryIds: ["art-living", "kitchen", "dining", "glass-bedroom"]
  },
  {
    slug: "dubai-hills-villa", title: "Family villa in Dubai Hills", market: "Dubai", type: "Villa",
    price: 1450000, area: 420, beds: 5, location: "Dubai Hills", sample: true,
    summary: "A 420 sqm five-bedroom villa with a pool and a landscaped garden.",
    description: "A five-bedroom family villa in Dubai Hills with a lit pool, a landscaped garden and wide living spaces that open onto the terrace.",
    features: ["420 sqm", "5 bedrooms", "Private pool", "Landscaped garden", "Covered parking"],
    coverId: "pool-villa", galleryIds: ["pool-villa", "garden-villa", "jungle-living", "dining"]
  },
  {
    slug: "achrafieh-apartment", title: "Apartment in Achrafieh, Beirut", market: "Lebanon", type: "Apartment",
    price: 420000, area: 180, beds: 3, location: "Achrafieh, Beirut", sample: true,
    summary: "A 180 sqm three-bedroom with a renovated living room and wall panelling.",
    description: "A three-bedroom apartment in Achrafieh with a renovated reception, wall panelling, a separate dining room and a fitted kitchen.",
    features: ["180 sqm", "3 bedrooms", "Renovated reception", "Separate dining room", "Parking"],
    coverId: "green-sofa", galleryIds: ["green-sofa", "orange-lounge", "kitchen", "boho-bedroom"]
  }
];

window.EE_CONTACT = {
  phone: { display: "+961 79 414 714", wa: "96179414714" },
  instagram: { handle: "eagle_eyerealestate", url: "https://instagram.com/eagle_eyerealestate" },
  map: "https://maps.app.goo.gl/u8S77VSBrE66n9JcA"
};
