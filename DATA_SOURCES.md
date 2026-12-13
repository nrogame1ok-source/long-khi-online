# Long Khi Online — nguồn dữ liệu

## Nguồn bảng mẫu và tài nguyên ảnh

Nguồn dữ liệu chính: [duykhongphai/DataNro](https://github.com/duykhongphai/DataNro), nhánh `main`, snapshot được kiểm tra tại commit `0ff08ab34602722cae391db29fdfc5f7b581df29` (2026-12-12).

Ứng dụng đọc các tệp JSON tĩnh trực tiếp từ:

`https://raw.githubusercontent.com/duykhongphai/DataNro/main/TeaMobi/`

Các bảng ở `Server1/`:
- `Maps.json`
- `MobTemplates.json`
- `NpcTemplates.json`
- `ItemTemplates.json`
- `ItemOptionTemplates.json`
- `NClasses.json`
- `Parts.json`
- `SkillOptionTemplates.json`

Dữ liệu bổ sung:
- `Mobs/MobFrames.json`: khung cắt và hoạt ảnh sprite quái.
- `Maps/MapTiles.json`: kích thước và bố cục tile của map.
- `Effects/EffectFrames.json`: khung cắt/hoạt ảnh hiệu ứng.
- `Icons/Sizes.json`: kích thước ảnh theo ID.
- `EffectHinh/Anim.json`: metadata dải sprite hiệu ứng ghép sẵn.
- `Effects/KhongCo.json`: danh sách ID hiệu ứng đã xác nhận không có ảnh.
- `Icons/KhongCo.json`: danh sách ID icon đã xác nhận không có ảnh.

Đường dẫn ảnh của nguồn:
- Icon/vật phẩm/kỹ năng/part: `Icons/{floor(id/1000)}/{id}.png`.
- NPC ghép sẵn: `NpcHinh/{npcTemplateId}.png`.
- Quái ghép sẵn: `MobHinh/{mobTemplateId}.png`.
- Sprite sheet quái: `Mobs/{mobTemplateId}.png`.
- Hiệu ứng: `Effects/{effectId}.png`.

README của nguồn mô tả API miễn phí và yêu cầu không dùng để kiếm tiền; Long Khí Online chỉ dùng nguồn này cho bản thử nghiệm phi thương mại. Không sao chép mã nguồn client/server từ các kho khác.

## Nguồn bố trí map cộng đồng

`NpcMapPositions.json` và `MapMobPlacements.json` trong repo Long Khí Online được trích xuất từ dữ liệu cộng đồng của [ahwuoc/GameNro](https://github.com/ahwuoc/GameNro), SQL tại commit `0f6b34c5feff6d096f32f2c4bccf99f67feff5ae`.

Đây không phải tọa độ xuất chính thức TeaMobi. Ứng dụng kiểm tra ID + tên map/template, tọa độ, cấp và HP trước khi sử dụng.

## Giới hạn đã xác minh

- Snapshot TeaMobi Server1: 187 map, 97 mẫu quái, 88 mẫu NPC, 2.130 vật phẩm, 269 loại option vật phẩm, 7 lớp nhân vật, 2.097 nhóm part, 63 option kỹ năng.
- Có 93 bộ MobFrames và 93 sprite sheet quái; 4 mẫu quái chưa có bộ frame/sheet.
- Có 85 ảnh NPC ghép sẵn; thiếu NPC ID 4 (Đậu thần), 50 (Quả trứng), 51 (Dưa hấu). Những vị trí NPC này vẫn có tương tác, chỉ không có ảnh ghép tĩnh.
- Có 93 bộ MobFrames/sprite sheet; thiếu mob ID 28, 29, 30 và 85.
- Trong 1.705 ID icon vật phẩm, 1.693 có ảnh; thiếu 12 ID: 8586, 17845, 17853, 17851, 17799, 17800, 17801, 17802, 17803, 17850, 17852, 17854.
- Parts có 14.213 ID ảnh riêng; 13.730 có ảnh icon, 483 ID chưa có ảnh trong kho.
- 22/22 ID icon kỹ năng có ảnh.
- Có 186 bố cục MapTiles cho 187 map; map ID 78 thiếu bố cục tile.
- Nguồn DataNro không có ảnh nền map hoặc bộ ảnh tile để dựng nền từ MapTiles. Ứng dụng tiếp tục thử ảnh nền từ API DataNRO cũ; nếu thiếu thì dùng nền dự phòng.
- Parts.json có mapping ID ảnh và offset; Icons có nhiều ảnh part, nhưng dữ liệu không xác định bộ đầu/thân/chân mặc định của nhân vật người chơi theo từng hành tinh và không kèm đầy đủ bảng tư thế/hoạt ảnh người chơi. Vì vậy không tự ghép hoặc vẽ canvas thay thế nhân vật Trái đất/Namek/Xayda.
- `Icons/KhongCo.json` có 2.725 ID icon máy chủ xác nhận không có ảnh; `Effects/KhongCo.json` có 203 ID hiệu ứng thiếu ảnh. `EffectHinh/Anim.json` có 97 dải hiệu ứng ghép sẵn.
- Không có bảng nhiệm vụ gốc, rơi đồ, option cụ thể của từng vật phẩm, cửa hàng/giá bán trong các bảng đang nạp. Nhiệm vụ nội bộ Long Khí Online vẫn được đánh dấu riêng, không giả làm nhiệm vụ NRO.
- MapTiles chỉ có dữ liệu số; không có atlas/tile PNG tương ứng trong nguồn này nên chưa thể dựng map đúng hình chỉ từ MapTiles.


## Tệp phụ đã rà soát

- `index.json` liệt kê 18 bộ dữ liệu máy chủ của TeaMobi; bản này cố định `Server1`, không trộn dữ liệu Server2–15/Super1–3 vì các bảng có thể khác nhau.
- `map.json` có 187 map và đã đối chiếu ID/tên khớp toàn bộ `Server1/Maps.json`; dùng `Maps.json` làm nguồn chuẩn.
- `server.txt` là danh sách địa chỉ máy chủ trực tuyến, không cần cho game offline nên không đưa vào runtime.
- `LinkMapsXmap.txt`, `GroupMapsXmap.txt`, `AutoLinkMapsWaypoint.txt` là đồ thị Xmap chép tay từ mod Dragonboy theo README của nguồn, không do máy chủ gửi và không tự cập nhật. Không trộn chúng vào dữ liệu cổng/map chính thức.
- 3 tệp `KhongCo.json` / `Sizes.json` được nạp để nhận diện ảnh thiếu và tránh yêu cầu lặp lại. `EffectHinh/Anim.json` được nạp cùng `EffectHinh/{id}.png`; chưa gán vào kỹ năng vì không có bảng skill→effect.

## Đối chiếu vị trí cộng đồng

- `NpcMapPositions.json`: 157 bản ghi; 9 bản ghi bị loại do map/NPC ID hoặc tên không khớp; 148 bản ghi hợp lệ, trong đó 6 vị trí thuộc NPC thiếu ảnh ghép tĩnh (vẫn giữ tương tác, chỉ không vẽ ảnh).
- `MapMobPlacements.json`: 691/691 bản ghi khớp map/quái, tọa độ, cấp và HP. Các vị trí trên map thiếu MapTiles không bị tự ý loại chỉ vì thiếu kích thước tile.
- Đối chiếu MapTiles: không có vị trí cộng đồng hợp lệ nào vượt biên kích thước tile của các map có dữ liệu tile.

Các tệp JSON và ảnh được tải qua API và lưu trong Cache Storage của trình duyệt để dùng offline sau lần đồng bộ đầu tiên.