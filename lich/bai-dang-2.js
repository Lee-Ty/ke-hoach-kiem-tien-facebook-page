// Lịch 31/12/2026 đến 6/1/2027. Mọi bài là ảnh và đều đăng chéo vào nhóm, mỗi nhóm tối đa 2 bài một ngày.
// n = tên tiếng Việt, x = bài viết, c = bình luận đầu tiên, a = ảnh có sẵn, g = ảnh 9 ô, s = tìm vật lạc thời, o = câu đố ai lấy
const KHUNG2 = [
  { h: '07:30', us: '7 rưỡi tối', g: ["x", "p"] },
  { h: '08:30', us: '8 rưỡi tối', g: ["h", "u"] },
  { h: '09:30', us: '9 rưỡi tối', g: ["s", "h"] },
  { h: '19:30', us: '7 rưỡi sáng', g: ["x"] },
  { h: '21:30', us: '9 rưỡi sáng', g: ["s", "p"] }
];
const NHOM2 = {
  s: ['Signs From Our Loved Ones', '', 'Chưa rõ', 'Chưa rõ', 'Chưa rõ', 'Ảnh 9 ô món ăn. Nhóm mạnh nhất của page.', 'Chủ đề nhóm khác với page, đọc nội quy và dừng nếu bị xoá bài'],
  h: ['Laugh Until It Hurts', '', 'Chưa rõ', 'Chưa rõ', 'Chưa rõ', 'Ảnh 9 ô, câu hỏi vui.', 'Đọc nội quy trong nhóm'],
  p: ['Southern Cooking', '2612842568992672', '1 triệu', '2.180', 'Món miền Nam nước Mỹ', 'Ảnh món ăn miền Nam kèm một câu hỏi', 'Quảng bá, bình luận thô lỗ'],
  x: ['Gen-X 65-80', '346205843066584', '42K', '280', 'California', 'Câu hỏi chữ, từ ngữ hồi nhỏ', 'Chính trị, ngôn từ thô'],
  u: ["Dull Women's Club (Original)", 'dullwomenscluboriginal', '1,6 triệu', '1.303', 'London, thành viên nhiều nước', 'Câu hỏi chữ nhẹ nhàng. Bài hỏi soda hay pop ở đây có 637 bình luận.', 'Bài trùng ý với bài đã có, họ duyệt kỹ']
};
const BAI2 = [
[ // Thứ Năm 31/12
  {"n": "Kể tên: Bang bạn hơn Texas ở đâu", "x": "", "c": "Texas, you may answer for yourselves.", "a": "anh-bang-ke-04.png", "t": 1},
  {"n": "Danh sách: Biết bạn ở miền Tây khi", "x": "", "c": "Say your state and add one more.", "a": "anh-bang-danh-sach-04.png", "t": 1},
  {"n": "Chọn số: Món ngày đầu năm", "x": "", "c": "Number, state, and who taught you that.", "g": ["What must be on the table on New Year's Day?", ["Black-eyed peas", "Collard greens", "Cornbread", "Pork and sauerkraut", "Ham", "Cabbage", "Tamales", "Pozole", "Lentils"], "each dish in a home serving bowl on a wooden table"]},
  {"n": "Thẻ chữ: Bang có tên hay nhất", "x": "", "c": "And which one did you misspell in school?", "a": "anh-bang-the-04.png", "t": 1},
  {"n": "Giao thừa: Bang bạn thả gì lúc nửa đêm", "x": "", "c": "Idaho drops a potato. Mount Olive, North Carolina drops a pickle. Your turn.", "a": "anh-bang-the-11.png", "t": 1}
],
[ // Thứ Sáu 1/1
  {"n": "Năm mới: Món may mắn của bang", "x": "", "c": "Black-eyed peas, sauerkraut, cabbage, tamales? Say your state.", "a": "anh-bang-the-12.png", "t": 1},
  {"n": "Năm mới ở từng bang", "x": "", "c": "What did we get wrong? Add your state.", "a": "anh-bang-danh-sach-11.png", "t": 1},
  {"n": "Ảnh 6 cảnh: Bang bạn đón giao thừa kiểu gì", "x": "", "c": "Number and state. Who are you with tonight?", "h": ["HOW DOES YOUR STATE RING IN THE NEW YEAR?", "GIVE THE NUMBER AND YOUR STATE.", "Present-day American scenes.", [["FIREWORKS OVER THE LAKE", "a family in blankets on a dock watching colorful fireworks reflected in the water"], ["BONFIRE ON THE BEACH", "friends in hoodies around a beach bonfire at night, toasting marshmallows"], ["POTLUCK AT THE CHURCH HALL", "older and younger neighbors filling plates from a long table of casseroles, paper decorations"], ["TWO-STEPPING AT THE DANCE HALL", "couples in cowboy hats and boots dancing on a wooden floor under string lights"], ["SNOWED IN WITH CARDS", "a family playing cards at a kitchen table, heavy snow outside the window, mugs of cocoa"], ["ASLEEP BY NINE", "a gray-haired couple asleep in bed with a dog at their feet, a clock on the nightstand"]]]},
  {"n": "Năm mới: Điều nên bỏ lại năm 2026", "x": "", "c": "Potholes count. Keep it friendly.", "a": "anh-bang-ke-11.png", "t": 1},
  {"n": "Ảnh 6 cảnh: Mùng 1 ở bang bạn trông thế nào", "x": "", "c": "Number and state.", "h": ["WHAT DOES NEW YEAR'S DAY LOOK LIKE IN YOUR STATE?", "GIVE THE NUMBER AND YOUR STATE.", "Present-day American scenes.", [["PEAS AND GREENS ON THE STOVE", "a grandmother and grandson stirring a big pot of black-eyed peas beside collard greens and cornbread"], ["FOOTBALL ON EVERY SCREEN", "a big group of friends cheering in a living room with wings and chips"], ["JUMPING IN THE COLD LAKE", "laughing adults in wool hats and modest swimwear running into an icy lake, a crowd cheering in coats"], ["HIKING IN THE SUN", "a family with backpacks on a red rock desert trail under a blue sky"], ["DIGGING OUT THE CAR", "two neighbors shoveling a car out of deep snow, smiling"], ["STILL IN PAJAMAS", "a couple on a sofa in pajamas at noon with coffee and a sleeping cat"]]]}
],
[ // Thứ Bảy 2/1
  {"n": "Năm mới: Chúc mừng năm mới giọng quê bạn", "x": "", "c": "Spell it the way it sounds. We'll guess the state.", "a": "anh-bang-the-13.png", "t": 1},
  {"n": "Biết tháng Giêng ở Trung Tây khi", "x": "", "c": "Say your state and today's temperature.", "a": "anh-bang-danh-sach-12.png", "t": 1},
  {"n": "Chọn số: Đồ ăn thừa sau lễ không bao giờ ăn", "x": "", "c": "Number and state.", "g": ["Which holiday leftover would you never eat?", ["Cold ham", "Turkey gravy", "Fruitcake", "Cranberry sauce", "Stuffing", "Green bean casserole", "Eggnog", "Sweet potatoes", "Oyster dressing"], "each leftover in a small covered dish or bowl on a kitchen counter"]},
  {"n": "Kể tên: Món bang bạn làm ngon nhất", "x": "", "c": "Say the state and the food.", "a": "anh-bang-ke-06.png", "t": 1},
  {"n": "Chọn số: Hải sản không bao giờ ăn", "x": "", "c": "Number and state.", "g": ["Which one would you never eat?", ["Catfish", "Pickled herring", "Smoked salmon", "Crawfish", "Oysters", "Eel", "Sardines", "Clams", "Crab"], "each seafood dish served simply on a plate"]}
],
[ // Chủ nhật 3/1
  {"n": "Thẻ chữ: Bang không có chữ A", "x": "", "c": "There are more than you think.", "a": "anh-bang-the-07.png", "t": 1},
  {"n": "Danh sách: Biết bạn ở Pennsylvania khi", "x": "", "c": "Which side of the state are you on?", "a": "anh-bang-danh-sach-07.png", "t": 1},
  {"n": "Chọn số: Thứ không bao giờ cho lên hot dog", "x": "", "c": "Chicago, we are looking at you.", "g": ["Never on a hot dog. Which one?", ["Ketchup", "Mustard", "Relish", "Sauerkraut", "Chili", "Coleslaw", "Mayo", "Raw onion", "Cheese sauce"], "one hot dog with each topping in a paper tray"]},
  {"n": "Kể tên: Cửa hàng chỉ bang bạn có", "x": "", "c": "Is it still open?", "a": "anh-bang-ke-07.png", "t": 1},
  {"n": "Chọn số: Khoai tây kiểu nào", "x": "", "c": "Only one. Number and state.", "g": ["Only one potato can stay. Which one?", ["French fries", "Tater tots", "Hash browns", "Mashed", "Baked", "Potato chips", "Potato salad", "Scalloped", "Potato skins"], "each potato dish in a small bowl or plate"]}
],
[ // Thứ Hai 4/1
  {"n": "Thẻ chữ: Pecan đọc thế nào", "x": "", "c": "And what state taught you that?", "a": "anh-bang-the-08.png", "t": 1},
  {"n": "Danh sách: Biết bạn ở Michigan khi", "x": "", "c": "Point to your town.", "a": "anh-bang-danh-sach-08.png", "t": 1},
  {"n": "Chọn số: Món barbecue gọi đầu tiên", "x": "", "c": "Number and state.", "g": ["Which one are you ordering first?", ["Brisket", "Pulled pork", "Ribs", "Smoked sausage", "Burnt ends", "Smoked turkey", "Tri-tip", "Pork steak", "Smoked chicken"], "each barbecue meat on butcher paper"]},
  {"n": "Kể tên: Tháng tệ nhất trong bang", "x": "", "c": "Say the state too.", "a": "anh-bang-ke-08.png", "t": 1},
  {"n": "Chọn số: Dừng xe ở đâu", "x": "", "c": "Number and state.", "g": ["Road trip. Where are you pulling over?", ["Giant ball of twine", "Roadside diner", "Fruit stand", "Cave tour", "Lighthouse", "Drive-in theater", "Scenic overlook", "Covered bridge", "Antique barn"], "each American roadside stop as a bright travel photo, all signs blank"]}
],
[ // Thứ Ba 5/1
  {"n": "Thẻ chữ: Gọi ông bà là gì", "x": "", "c": "Mamaw, Nana, Meemaw, Oma? Say your state.", "a": "anh-bang-the-09.png", "t": 1},
  {"n": "Danh sách: Biết bạn ở California khi", "x": "", "c": "North or south?", "a": "anh-bang-danh-sach-09.png", "t": 1},
  {"n": "Chọn số: Món sáng không bao giờ ăn", "x": "", "c": "Number and state.", "g": ["Which breakfast would you never eat?", ["Scrapple", "Grits", "Corned beef hash", "Oatmeal", "Livermush", "Biscuits and gravy", "Cold cereal", "Fried bologna", "Cottage cheese"], "each breakfast food on a diner plate"]},
  {"n": "Kể tên: Thị trấn nhỏ đáng ghé", "x": "", "c": "What do you order there?", "a": "anh-bang-ke-09.png", "t": 1},
  {"n": "Chọn số: Kem vị nào không ăn", "x": "", "c": "Number and state.", "g": ["Which flavor would you never order?", ["Butter pecan", "Rum raisin", "Black licorice", "Mint chip", "Coffee", "Pistachio", "Maple walnut", "Bubble gum", "Lemon"], "one scoop of each ice cream flavor in a glass dish"]}
],
[ // Thứ Tư 6/1
  {"n": "Thẻ chữ: Linh vật trường đại học", "x": "", "c": "Reply with the school if you know it.", "a": "anh-bang-the-10.png", "t": 1},
  {"n": "Danh sách: Biết bạn ở Ohio khi", "x": "", "c": "O-H?", "a": "anh-bang-danh-sach-10.png", "t": 1},
  {"n": "Chọn số: Bánh mì nào thắng", "x": "", "c": "Number and state.", "g": ["Which bread wins?", ["Cornbread", "Sourdough", "Biscuits", "Bagel", "Rye", "Fry bread", "Texas toast", "Hushpuppies", "Banana bread"], "each bread freshly baked on a floured table"]},
  {"n": "Kể tên: Mùi của quê nhà", "x": "", "c": "Paper mill, orange blossom, cut hay?", "a": "anh-bang-ke-10.png", "t": 1},
  {"n": "Chọn số: Đồ chua không bao giờ ăn", "x": "", "c": "Number and state.", "g": ["Which one stays in the jar?", ["Pickled eggs", "Dill pickles", "Pickled beets", "Sauerkraut", "Chow-chow", "Pickled okra", "Pig feet", "Pickled onions", "Watermelon rind"], "each pickled food in a clear glass jar with no label"]}
]
];
