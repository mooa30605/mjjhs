# 滿州國中學習網頁

- 滿中學習星盤（學生使用）：`star/`。國中地理第一冊「島嶼解謎隊」在 `star/isle/`，第二到六冊從星盤連到 `geo2/` 到 `geo6/`。帳號和紀錄在學校的 Google Apps Script 後台
- 先前的圓球星盤：還沒做新版的歷史（七下到九下）先從那裡進去；其他存檔
- `starchart/`：早期靜態版，只做存檔，首頁不再連結
- 國中地理第二冊「六封沒有寄到的信」：`geo2/`（授權與資料來源見 `geo2/授權與來源.md`）
- 國中地理第三冊「抬頭的人」：`geo3/`（授權與資料來源見 `geo3/授權與來源.md`）
- 國中地理第四冊「腳下的遠方」：`geo4/`（授權與資料來源見 `geo4/授權與來源.md`）
- 國中地理第五冊「風的來路」：`geo5/`；第六冊「叫得出名字的地方」：`geo6/`
- 國中歷史第一冊「誰把它寫下來」：`his1/`，六課，從星盤的歷史進去；每課的出處寫在課文最後的「怎麼知道的」
- 國中公民第一冊「留一個位子」：`civ1/`，六課，從星盤的公民進去；法條白話改寫自全國法規資料庫，出處寫在課文最後的「怎麼知道的」

星空資料來自 [d3-celestial](https://github.com/ofrohn/d3-celestial)（BSD-3-Clause, Olaf Frohn）。
月面照片：NASA/GSFC/Arizona State University，月球勘測軌道衛星廣角相機拼圖（公有領域，[維基共享資源](https://commons.wikimedia.org/wiki/File:LRO_WAC_Nearside_Mosaic.jpg)）。月亮的明暗照當天月齡算，位置和移動是示意，不是當晚的真實位置。

天際線的山名（star/sky.js 的 PK）：只標從滿州國中（北緯 22.0249、東經 120.8394）看得到的山。有沒有被擋住，是用 AWS Terrain Tiles 地形算視線得到的。山的位置取自 OpenStreetMap（© OpenStreetMap contributors，ODbL）；海拔核對過健行筆記等登山紀錄。豬老束山的海拔只有 OpenStreetMap 一個出處。
