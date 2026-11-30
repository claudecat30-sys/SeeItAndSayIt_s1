/* 影片設定（可不填）：
   1) 最簡單：把 MP4 照檔名放進這個 videos 資料夾（例如 ph-a.mp4），App 會自動找到。
   2) 影片放在網站上：在 VIDLIST 寫「檔名代號: 網址」，例如
        'ph-a':'https://你的網域/videos/ph-a.mp4',
   3) 某一次課要多加影片：在 VIDEXTRA 寫「第幾次課: [ {id:'代號', t:'標題'} ]」，
      放 videos/代號.mp4；加 seg:'warm'（或 rd、ca、eec、rf）會出現在那一段，不寫就出現在本課影片裡。
*/
window.VIDLIST={
};
window.VIDEXTRA={
  // 1:[{id:'c01-extra1',t:'第 1 次課 加映：打招呼歌',seg:'warm'}],
};
