// Page 2: "Bang bạn gọi là gì, ăn thế nào?" 56 bài, 7 ngày x 8 khung giờ (phút 30, xen giữa page 1).
// n = tên tiếng Việt, x = bài viết, c = bình luận đầu tiên, v = video có sẵn, a = ảnh có sẵn, i = [dòng chữ, cảnh] cho Muse.
// q = [câu hỏi in trên ảnh, dòng cuối ảnh], không có dòng cuối thì dùng "What state are you in?". Bài ảnh không cần caption, x chỉ dùng cho video.
// id giữ cố định để dấu đã đăng không bị lệch khi thêm khung giờ
const KHUNG2 = [
  { id: 0, h: '07:30', us: '7 rưỡi tối', g: ['x'] },
  { id: 5, h: '08:30', us: '8 rưỡi tối', g: [] },
  { id: 1, h: '09:30', us: '9 rưỡi tối', g: ['j', 'p'] },
  { id: 2, h: '18:30', us: '6 rưỡi sáng', g: ['u'] },
  { id: 6, h: '19:30', us: '7 rưỡi sáng', g: [] },
  { id: 3, h: '20:30', us: '8 rưỡi sáng', g: ['j'] },
  { id: 7, h: '21:30', us: '9 rưỡi sáng', g: [] },
  { id: 4, h: '22:30', us: '10 rưỡi sáng', g: [] }
];
const NHOM2 = {
  j: ['The America We Remember', '1643427799249059', '850K', '10.000', 'Tên nhóm là nước Mỹ', 'Câu hỏi ngắn về món ăn, gia đình, từ ngữ. Trong nhóm có bài mang tên giống page và bài gắn nhãn AI.', 'Không công khai nội quy, xem lại sau khi vào'],
  p: ['Southern Cooking', '2612842568992672', '1 triệu', '2.180', 'Món miền Nam nước Mỹ', 'Ảnh món ăn miền Nam kèm một câu hỏi', 'Quảng bá, bình luận thô lỗ'],
  x: ['Gen-X 65-80', '346205843066584', '42K', '280', 'California', 'Câu hỏi chữ, từ ngữ hồi nhỏ', 'Chính trị, ngôn từ thô'],
  u: ["Dull Women's Club (Original)", 'dullwomenscluboriginal', '1,6 triệu', '1.303', 'London, thành viên nhiều nước', 'Câu hỏi chữ nhẹ nhàng. Bài hỏi soda hay pop ở đây có 637 bình luận.', 'Bài trùng ý với bài đã có, họ duyệt kỹ']
};
const BAI2 = [
[ // Thứ Sáu 25/12
  { n: 'Bữa lớn gọi là gì', x: 'What do you call the big meal on Christmas Day: dinner or supper?\n\nAnd what state are you in?', c: 'Dinner at noon and supper at night, or the other way around?', i: ['Dinner or supper?', 'a big family Christmas table at midday with a baked ham, dinner rolls, casseroles and a gravy boat, holiday candles, empty chairs.'] },
  { n: "Thực đơn: Bánh nướng Giáng sinh", x: "Which pie goes first at your house on Christmas?\n\nGive me the number and your state.", c: "Pecan people, how do you say it out loud?", a: 'anh-menu-01-pie.png' },
  { n: 'Dressing hay stuffing', x: 'Dressing or stuffing?\n\nAnd what state are you in?', c: 'And does it go inside the bird or in its own pan?', i: ['Dressing or stuffing?', 'a cast iron skillet of golden cornbread dressing with sage and celery, a serving spoon taking the first scoop, a roast turkey blurred behind, a wooden holiday table.'] },
  { q: ["What's breakfast on Christmas morning?"], n: 'Bữa sáng ngày Giáng sinh', x: 'What does your family eat for breakfast on Christmas morning?', c: 'Cinnamon rolls, biscuits and gravy, tamales, leftover pie? Add your state.', i: ['Christmas breakfast?', 'a kitchen table on Christmas morning with a pan of iced cinnamon rolls, biscuits and gravy, a plate of tamales, coffee mugs, tree lights glowing behind.'] },
  { n: "Đố biển số: BN GOOD", x: "Can you read this Christmas plate?\n\nAnd what would yours say?", c: "Answer: Been good?", l: 1, a: 'anh-bien-so-01-bngood.png' },
  { n: 'Video: Bạn gọi là gì?', x: 'Soda or pop? Sub or hoagie?\n\nTell me your state and I bet your neighbors disagree.', c: 'Which one of the six gets you the strangest looks when you travel?', v: 'bang-1-what-do-you-call-it.mp4' },
  { q: ["When do you put on a coat?"], n: "Hai bang: 40 độ F", x: "At what temperature do you put on a coat?\n\nAnd what state are you in?", c: "Shorts in January also counts as an answer.", w: ["FLORIDA, 40 DEGREES", "a man wrapped in a parka, two scarves and mittens, shivering beside a palm tree", "MINNESOTA, 40 DEGREES", "a cheerful man in shorts and a T-shirt grilling burgers beside a pile of melting snow"] },
  { n: 'Ham hay gà tây', x: 'Ham or turkey on the Christmas table?\n\nWhat state are you in?', c: 'Or is it something else at your house?', a: 'anh-bang-01-christmas-meat.png' }
],
[ // Thứ Bảy 26/12
  { q: ["Soda, pop or Coke?"], n: 'Soda, pop hay Coke', x: 'What do you call it where you live: soda, pop or Coke?\n\nSay your state too.', c: 'This one splits the whole map.', i: ['What do you call this?', 'three ice-cold glasses of dark fizzy drink with ice and plain unlabeled glass bottles on a diner counter, bubbles and condensation.'] },
  { n: "Thực đơn: Sốt barbecue", x: "Which sauce belongs on barbecue where you live?\n\nNumber and state.", c: "Number 4 is an Alabama thing. Speak up.", a: 'anh-menu-02-sauce.png' },
  { q: ["Cornbread: sugar or no sugar?"], n: 'Bánh ngô có đường không', x: 'Cornbread: sugar or no sugar?\n\nAnd what state are you in?', c: 'Careful. Families have stopped speaking over this one.', i: ['Sugar or no sugar?', 'a cast iron skillet of golden cornbread on a checkered cloth, one wedge pulled out, butter melting on top, a small bowl of sugar and a jar of honey beside it.'] },
  { q: ["Garage sale, yard sale or tag sale?"], n: 'Bán đồ cũ trước nhà', x: "What do you call a sale in someone's driveway: garage sale, yard sale, tag sale or rummage sale?", c: 'Add your state. Tag sale people, please explain yourselves.', i: ['What do you call this sale?', 'a sunny suburban driveway with folding tables of old lamps, toys, books and dishes, a rack of clothes, a blank cardboard sign.', 1] },
  { n: "Đố biển số: H8 SNOW", x: "Can you read this one?\n\nWhat would your plate say about your weather?", c: "Answer: Hate snow.", l: 1, a: 'anh-bien-so-02-h8snow.png' },
  { n: 'Sneakers hay tennis shoes', x: 'Sneakers or tennis shoes?\n\nWhat state are you in?', c: 'Even if you have never played tennis in them.', a: 'anh-bang-02-sneakers.png' },
  { n: "Video: Đọc biển số xe", x: "Five plates. Could you read all of them?\n\nWhat would yours say?", c: "The last one is the hardest. Say it out loud.", v: 'bang-5-read-this-plate.mp4' },
  { n: 'Chili có đậu không', x: 'Chili: beans or no beans?\n\nWhat state are you in?', c: 'Texas, we already know.', a: 'anh-bang-03-chili.png' }
],
[ // Chủ nhật 27/12
  { q: ["What do you call this bug?","Where did you grow up?"], n: 'Con bọ phát sáng mùa hè', x: 'What do you call the little bug that lights up in summer?\n\nAnd where did you grow up?', c: 'Firefly, lightning bug, or something else?', i: ['What do you call this bug?', 'a summer field at dusk filled with tiny glowing yellow lights of fireflies, one firefly in sharp focus on a blade of grass, a farmhouse in the distance.', 1] },
  { n: "Thực đơn: Khoai tây chiên chấm gì", x: "What do you dip your fries in?\n\nNumber and state.", c: "Utah, please explain number 4 to everyone else.", a: 'anh-menu-03-fries.png' },
  {"n":"Chọn số: Món miền Nam không ăn nổi","x":"","c":"Say the number, then say where you grew up.","g":["Which one would you never eat?",["Grits","Fried okra","Collard greens","Chitlins","Boiled peanuts","Livermush","Pickled pigs feet","Fried green tomatoes","Catfish"],"each food served simply on a rustic Southern table"]},
  {"n":"Bốn bang: chỉ đường","x":"ASKING FOR DIRECTIONS IN DIFFERENT STATES","c":"How do people give directions in yours?","r":["ASKING FOR DIRECTIONS IN DIFFERENT STATES",[["MASSACHUSETTS","TURN WHERE THE STORE USED TO BE","an old man pointing at an empty lot, a confused driver"],["VERMONT","PAST THE THIRD RED BARN","the same old man pointing down a country road lined with red barns"],["CALIFORNIA","ANSWERS IN FREEWAY NUMBERS","the same old man in sunglasses drawing a tangle of roads in the air"],["TEXAS","JUST FOUR HOURS THAT WAY","the same old man in a cowboy hat pointing at an endless flat horizon"]]]},
  { n: "Đố biển số: BLS UR HT", x: "If you're from the South, you got this in one second. What does it say?", c: "Answer: Bless your heart.", l: 1, a: 'anh-bien-so-03-blsurht.png' },
  { n: 'Video: Bạn ăn thế nào?', x: 'Sugar in cornbread? Beans in chili?\n\nSix plates. Pick your lane.', c: 'Which one is not up for discussion in your state?', v: 'bang-2-how-do-you-eat-it.mp4' },
  { q: ["How much snow closes school?"], n: "Hai bang: tuyết rơi", x: "How much snow does it take to close school where you live?", c: "One inch, one foot, or just the word \"flurries\"?", w: ["GEORGIA, ONE INCH OF SNOW", "frantic shoppers racing carts past empty bread and milk shelves in a grocery store", "MAINE, ONE FOOT OF SNOW", "a calm child with a backpack waiting at a school bus stop in deep snow, waving"] },
  { n: 'Trà đá ngọt hay không', x: 'Iced tea: sweet or unsweet?\n\nWhat state are you in?', c: 'How far north do you have to drive before nobody has sweet tea?', a: 'anh-bang-04-iced-tea.png' }
],
[ // Thứ Hai 28/12
  { q: ["Cart, buggy or wagon?"], n: 'Xe đẩy ở siêu thị', x: 'What do you push around the grocery store: a cart, a buggy or a wagon?\n\nWhat state are you in?', c: 'And do you put it back?', i: ['What do you call this?', 'a metal shopping cart with a few groceries in a bright supermarket aisle, shelves of plain packages softly blurred behind.', 1] },
  { n: "Thực đơn: Chili ăn với gì", x: "What goes under your chili?\n\nNumber and state.", c: "Cincinnati has been waiting for this question.", a: 'anh-menu-04-chili.png' },
  {"n":"Chọn số: Món ăn kèm gà rán","x":"","c":"And what did your grandma serve with it?","g":["One side with fried chicken. Which one?",["Mac and cheese","Mashed potatoes","Coleslaw","Potato salad","Biscuits","Baked beans","Corn on the cob","Collard greens","Fried okra"],"each side dish in a small bowl on a checkered cloth"]},
  {"n":"Bốn bang: sáng thứ Hai","x":"MONDAY MORNING IN DIFFERENT STATES","c":"What does Monday look like in yours?","r":["MONDAY MORNING IN DIFFERENT STATES",[["NEW YORK","PASSES THE TAXI ON FOOT","a woman in a coat speed-walking past a line of stopped taxis"],["TEXAS","DRIVES AN HOUR, SAME CITY","the same woman in a pickup truck on an endless city highway"],["HAWAII","CHECKS THE SURF FIRST","the same woman in office clothes holding a surfboard at the beach"],["IOWA","WAVES AT EVERY TRUCK","the same woman waving happily at a farm truck on a country road"]]]},
  { n: "Đố biển số: L8 4 WRK", x: "Spotted on a Monday morning. Can you read it?\n\nWhat would yours say?", c: "Answer: Late for work.", l: 1, a: 'anh-bien-so-04-l84wrk.png' },
  { n: 'Vòi nước hay bubbler', x: 'Water fountain or bubbler?\n\nWhat state are you in?', c: 'Bubbler is a real answer in Wisconsin and Rhode Island.', a: 'anh-bang-05-bubbler.png' },
  { n: "Video: Bạn gọi là gì? Phần 2", x: "Skillet or frying pan? Remote or clicker?\n\nSix more words your state fights about.", c: "What do your grandparents call the remote?", v: 'bang-6-what-do-you-call-it-2.mp4' },
  { n: 'Hot dog có ketchup không', x: 'Ketchup on a hot dog: yes or no?\n\nWhat state are you in?', c: 'Chicago is typing.', a: 'anh-bang-06-hot-dog.png' }
],
[ // Thứ Ba 29/12
  { q: ["How do you say pecan?"], n: 'Đọc chữ pecan thế nào', x: "How do you say 'pecan'?\n\nAnd what state are you in?", c: 'PEE-can or puh-KAHN?', i: ['How do you say it?', 'a wooden bowl of shelled and unshelled pecans beside a slice of pecan pie on a rustic table, a metal nutcracker.'] },
  { n: "Thực đơn: Thịt ăn sáng", x: "You get one breakfast meat for the rest of your life. Which one?\n\nNumber and state.", c: "Scrapple people, tell everyone what it is.", a: 'anh-menu-05-meat.png' },
  {"n":"Chọn số: Casserole bỏ qua","x":"","c":"And which one would you go back for twice?","g":["Which casserole do you skip?",["Green bean","Tuna noodle","Sweet potato","Squash","Tater tot","Chicken and rice","Broccoli cheese","Hash brown","King Ranch"],"each casserole in its own baking dish with one scoop taken out, church potluck table"]},
  {"n":"Bốn bang: ngày tuyết rơi","x":"SNOW DAY IN DIFFERENT STATES","c":"Which one did we get right?","r":["SNOW DAY IN DIFFERENT STATES",[["MICHIGAN","DRIVES TO WORK","a calm man in a light jacket driving through deep snow with a coffee"],["GEORGIA","BUYS ALL THE BREAD","the same man hugging ten loaves of bread in an empty store aisle"],["FLORIDA","PHOTOGRAPHS THE FROST","the same man in shorts taking a picture of one frosty leaf"],["COLORADO","CALLS IN \"SICK\"","the same man grinning in ski goggles with a phone at his ear"]]]},
  { n: "Đố biển số: GR8 2 C U", x: "Friendliest plate on the highway. What does it say?", c: "Answer: Great to see you.", l: 1, a: 'anh-bien-so-05-gr82cu.png' },
  { n: 'Video: Bạn đọc thế nào?', x: 'Say these six words out loud.\n\nWhat state gave you that accent?', c: 'Which one did somebody last correct you on?', v: 'bang-3-how-do-you-say-it.mp4' },
  { q: ["How far is just down the road?"], n: "Hai bang: đường xa", x: "How far is \"just down the road\" in your state?", c: "Minutes, miles or hours? Say which state.", w: ["NEW JERSEY, 40 MINUTES AWAY", "a couple packing suitcases, pillows and a cooler into a small car as if leaving for a week", "TEXAS, FOUR HOURS AWAY", "a relaxed driver in a pickup truck with one hand on the wheel and a cup of coffee, an endless straight highway ahead"] },
  { n: 'Barbecue heo hay bò', x: 'Barbecue: pork or beef?\n\nWhat state are you in?', c: 'And what goes on it: vinegar, mustard, tomato or nothing?', a: 'anh-bang-07-barbecue.png' }
],
[ // Thứ Tư 30/12
  { q: ["What do you call this strip of grass?"], n: 'Dải cỏ cạnh vỉa hè', x: 'What do you call the strip of grass between the sidewalk and the street?', c: 'Tree lawn, devil strip, parking strip, berm, verge? Some places have no word at all.', i: ['What do you call this strip?', 'a quiet American residential street with a narrow strip of green grass and a tree between the sidewalk and the curb, the grass strip clearly in the center, sunny day.', 1] },
  { n: "Thực đơn: Bơ đậu phộng ăn với gì", x: "What goes with the peanut butter?\n\nNumber and state.", c: "New England has strong feelings about number 3.", a: 'anh-menu-06-peanut-butter.png' },
  {"n":"Chọn số: Bánh mì kẹp gọi món nào","x":"","c":"Number and state. Defend it.","g":["Which sandwich are you ordering?",["BLT","Po'boy","Cheesesteak","Lobster roll","Reuben","Cuban","Fried bologna","Pimento cheese","Pulled pork"],"each sandwich cut in half on butcher paper on a diner counter"]},
  {"n":"Bốn bang: đi siêu thị","x":"GROCERY SHOPPING IN DIFFERENT STATES","c":"What is always in your cart?","r":["GROCERY SHOPPING IN DIFFERENT STATES",[["WISCONSIN","ONE CART, ALL CHEESE","a proud woman pushing a cart stacked high with cheese wheels"],["LOUISIANA","CRAWFISH BY THE SACK","the same woman carrying a big mesh sack of crawfish over her shoulder"],["ARIZONA","PARKS FOR THE SHADE","the same woman parked far away under one tiny tree in a huge hot parking lot"],["MAINE","MAKES EYE CONTACT WITH A LOBSTER","the same woman staring nervously at a lobster in a tank"]]]},
  { n: "Đố biển số: EZ4U2SAY", x: "This one takes a second. Can you read it out loud?", c: "Answer: Easy for you to say.", l: 1, a: 'anh-bien-so-06-ez4u2say.png' },
  { n: 'Casserole hay hotdish', x: 'Casserole or hotdish?\n\nWhat state are you in?', c: 'Minnesota, this is your moment.', a: 'anh-bang-08-hotdish.png' },
  { n: "Video: Bang nào hơn? Phần 2", x: "Florida or California? Maryland or Oregon?\n\nSix rounds. Defend your state.", c: "Which state got robbed?", v: 'bang-7-which-state-does-it-better-2.mp4' },
  { n: 'Ăn pizza thế nào', x: 'Pizza: fold it, or fork and knife?\n\nWhat state are you in?', c: 'New York and Chicago may both speak, one at a time.', a: 'anh-bang-09-pizza.png' }
],
[ // Thứ Năm 31/12
  { q: ["Which state would you move to in 2027?","And which one are you in now?"], n: 'Muốn chuyển đến bang nào', x: 'If you could wake up in a different state in 2027, which one would you pick?', c: 'And what would you miss about yours?', i: ['Wake up in which state?', 'an open highway splitting toward four landscapes side by side, desert mesas, snowy mountains, a sunny beach and green farmland, bright morning.', 1] },
  { n: "Thực đơn: Đồ ăn vặt đêm giao thừa", x: "Which one disappears first at your New Year's Eve party?\n\nNumber and state.", c: "And who always brings it?", a: 'anh-menu-07-new-year.png' },
  {"n":"Chọn số: Món ngày đầu năm","x":"","c":"Number, state, and who taught you that.","g":["What must be on the table on New Year's Day?",["Black-eyed peas","Collard greens","Cornbread","Pork and sauerkraut","Ham","Cabbage","Tamales","Pozole","Lentils"],"each dish in a home serving bowl on a wooden table"]},
  {"n":"Bốn bang: đêm giao thừa","x":"NEW YEAR'S EVE IN DIFFERENT STATES","c":"What happens in your state at midnight?","r":["NEW YEAR'S EVE IN DIFFERENT STATES",[["NEW YORK","STANDS IN THE COLD SINCE NOON","a bundled-up couple shivering in a huge crowd under city lights"],["FLORIDA","TOASTS IN FLIP-FLOPS","the same couple in shorts raising glasses on a beach"],["PENNSYLVANIA","GUARDS THE SAUERKRAUT","the same couple standing seriously beside a big steaming pot"],["NEVADA","FORGETS WHAT DAY IT IS","the same couple blinking at the sunrise in party hats, neon lights behind them"]]]},
  { n: "Đố biển số: B4 MIDNT", x: "Last plate of the year. Can you read it?\n\nWhat would yours say for 2027?", c: "Answer: Before midnight.", l: 1, a: 'anh-bien-so-07-b4midnt.png' },
  { n: 'Video: Bang nào hơn?', x: 'Texas or Tennessee? Georgia or South Carolina?\n\nSix rounds. Defend your state.', c: 'Which matchup did I get wrong?', v: 'bang-4-which-state-does-it-better.mp4' },
  { q: ["Do strangers talk to you in line?"], n: "Hai bang: người lạ bắt chuyện", x: "Do strangers talk to you in line where you live?\n\nWhat state are you in?", c: "And do you talk back?", w: ["NEW YORK, IN LINE", "six people in winter coats standing in a coffee shop line, all silently looking straight ahead", "TENNESSEE, IN LINE", "a cashier and four customers laughing together at a small grocery store, one showing family photos, the line not moving at all"] },
  { n: 'Giao thừa ở nhà hay ra ngoài', x: "New Year's Eve: stay home or go out?\n\nWhat state are you in?", c: 'And do you make it to midnight?', a: 'anh-bang-10-new-year.png' }
]
];
