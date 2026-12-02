## URL : https://roadmap.sh/projects/task-tracker

# CLI Todo Uygulaması

Node.js kullanılarak geliştirilmiş, görevlerinizi terminal üzerinden yönetmenizi sağlayan ve verileri yerel bir `db.json` dosyasında saklayan basit bir komut satırı (CLI) Todo uygulamasıdır.

## Özellikler

* Yeni görev ekleme
* Tüm görevleri veya belirli bir duruma (`todo`, `in_progress`, `done`) göre filtrelenmiş görevleri listeleme
* Mevcut görevin içeriğini güncelleme
* Görev durumunu "devam ediyor" (`in_progress`) veya "tamamlandı" (`done`) olarak işaretleme
* Görev silme
* Harici bir bağımlılık (paket) gerektirmez; yalnızca Node.js yerleşik modüllerini (`fs`, `path`, `crypto`) kullanır.

## Gereksinimler

* [Node.js](https://nodejs.org/) (v14.17.0 veya üzeri önerilir)