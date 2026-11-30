import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PublicLayout } from '../components/PublicLayout'
import { useLang } from '../i18n/useLang'

interface Shot {
  file: string
  captionTr: string
  captionEn: string
}

interface Category {
  slugId: string
  titleTr: string
  titleEn: string
  shots: Shot[]
}

const CATEGORIES: Category[] = [
  {
    slugId: 'platform',
    titleTr: 'Platform Genel Bakış',
    titleEn: 'Platform Overview',
    shots: [
      { file: '00_login_page.png',    captionTr: 'Giriş sayfası — organizasyon tabanlı kimlik doğrulama', captionEn: 'Login screen — organisation-based authentication' },
      { file: '01_app_main.png',      captionTr: 'Ana uygulama görünümü — gezinme ve modül erişimi',      captionEn: 'Main application view — navigation and module access' },
      { file: '01_dashboard.png',     captionTr: 'Gösterge paneli — kaynak veri özeti',                  captionEn: 'Dashboard — weld data summary panel' },
      { file: '02_weld_analysis.png', captionTr: 'Kaynak analiz akışı — parametre girişi',               captionEn: 'Weld analysis workflow — parameter input' },
    ],
  },
  {
    slugId: 'analysis',
    titleTr: 'Analiz ve Kalite Modülleri',
    titleEn: 'Analysis & Quality Modules',
    shots: [
      { file: '03_analysis_result.png', captionTr: 'Analiz sonuçları — kalite skoru ve kriter değerlendirmesi', captionEn: 'Analysis results — quality score and criteria evaluation' },
      { file: '03_analysis_view.png',   captionTr: 'Analiz görünümü — parametre duyarlılık özeti',             captionEn: 'Analysis view — parameter sensitivity summary' },
      { file: '06_model_catalog.png',   captionTr: 'AI Model Kataloğu — model durumu ve kalibrasyon bilgisi',  captionEn: 'AI Model Catalog — model status and calibration info' },
      { file: '07_model_catalog.png',   captionTr: 'Model Kataloğu — alternatif görünüm',                      captionEn: 'Model Catalog — alternative view' },
    ],
  },
  {
    slugId: 'ai-vision',
    titleTr: 'AI Görü ve Görüntü Muayenesi',
    titleEn: 'AI Vision & Image Inspection',
    shots: [
      { file: '05_static_inspection.png', captionTr: 'Statik muayene — görüntü tabanlı nokta tespiti',    captionEn: 'Static inspection — image-based spot detection' },
      { file: '08_static_inspection.png', captionTr: 'Statik muayene — çakma tespiti ve sınıflandırma',   captionEn: 'Static inspection — spot detection and classification' },
      { file: '09_annotation.png',        captionTr: 'Görüntü ek açıklama — insan doğrulama arayüzü',     captionEn: 'Image annotation — human review interface' },
      { file: '11_annotation.png',        captionTr: 'Ek açıklama görünümü — etiket ve onay akışı',       captionEn: 'Annotation view — label and approval workflow' },
      { file: '10_dataset_dashboard.png', captionTr: 'Veri seti gösterge paneli — model eğitim hazırlığı', captionEn: 'Dataset dashboard — model training readiness' },
    ],
  },
  {
    slugId: 'engineering',
    titleTr: 'Mühendislik Araçları',
    titleEn: 'Engineering Tools',
    shots: [
      { file: '04_lobe_lab.png',          captionTr: 'Lobe Lab — proses penceresi tarama ve simülasyonu',  captionEn: 'Lobe Lab — process window scanning and simulation' },
      { file: '05_failure_analysis.png',  captionTr: 'Hata analizi — olasılık matrisi ve AHSS modları',   captionEn: 'Failure analysis — probability matrix and AHSS modes' },
      { file: '06_statistical_doe.png',   captionTr: 'İstatistiksel DOE — Taguchi ortogonal dizi',        captionEn: 'Statistical DOE — Taguchi orthogonal array' },
      { file: '07_statistical_doe.png',   captionTr: 'DOE ANOVA sonuçları — ana etki ve S/G analizi',     captionEn: 'DOE ANOVA results — main effect and S/N analysis' },
    ],
  },
  {
    slugId: 'energy-monitoring',
    titleTr: 'Enerji ve Canlı İzleme',
    titleEn: 'Energy & Live Monitoring',
    shots: [
      { file: '08_live_monitoring.png', captionTr: 'Canlı izleme — MFDC akım ve voltaj takibi',           captionEn: 'Live monitoring — MFDC current and voltage tracking' },
      { file: '09_live_monitoring.png', captionTr: 'Canlı izleme — dinamik direnç ve enerji penceresi',   captionEn: 'Live monitoring — dynamic resistance and energy window' },
      { file: '12_energy.png',          captionTr: 'Enerji analizi — I²Rt hesaplama ve optimum pencere',  captionEn: 'Energy analysis — I²Rt calculation and optimal window' },
    ],
  },
]

export function ScreenshotsPage() {
  const { lang } = useLang()
  const isTr = lang === 'tr'
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const displayedCategories = activeCategory
    ? CATEGORIES.filter(c => c.slugId === activeCategory)
    : CATEGORIES

  const totalShots = CATEGORIES.reduce((sum, c) => sum + c.shots.length, 0)

  return (
    <PublicLayout>
      <main className="pub-main">

        {/* Hero */}
        <section className="pub-hero" aria-labelledby="screenshots-hero">
          <span className="eyebrow">{isTr ? 'Teknik Önizleme' : 'Technical Preview'}</span>
          <h1 id="screenshots-hero">
            {isTr ? 'Uygulama Ekran Görüntüleri' : 'Application Screenshots'}
          </h1>
          <p className="lead">
            {isTr
              ? `${totalShots} gerçek uygulama ekranı — üretim ortamında çekilmiş, düzenlenmemiş görüntüler.`
              : `${totalShots} real application screens — unedited images taken from the live application.`}
          </p>
        </section>

        {/* Disclaimer */}
        <aside className="pub-trust screenshots-disclaimer" role="note">
          <span className="pub-icon" aria-hidden="true">i</span>
          <span>
            <b>{isTr ? 'Teknik Önizleme: ' : 'Technical Preview: '}</b>
            {isTr
              ? 'Bu ekranlar çalışan bir uygulamadan alınmıştır. SpotWeldPro AI, sürekli geliştirilmekte olan bir mühendislik prototipidir. Üretim ortamı veya endüstriyel sertifika iddiasında bulunulmamaktadır.'
              : 'These screens are taken from a working application. SpotWeldPro AI is an engineering prototype under active development. No production-environment or industrial-certification claims are made.'}
          </span>
        </aside>

        {/* Category filter */}
        <div className="screenshots-filter" role="group" aria-label={isTr ? 'Kategori filtresi' : 'Category filter'}>
          <button
            type="button"
            className={'screenshots-filter-btn' + (!activeCategory ? ' active' : '')}
            onClick={() => setActiveCategory(null)}
          >
            {isTr ? 'Tümü' : 'All'} ({totalShots})
          </button>
          {CATEGORIES.map(c => (
            <button
              key={c.slugId}
              type="button"
              className={'screenshots-filter-btn' + (activeCategory === c.slugId ? ' active' : '')}
              onClick={() => setActiveCategory(activeCategory === c.slugId ? null : c.slugId)}
            >
              {isTr ? c.titleTr : c.titleEn} ({c.shots.length})
            </button>
          ))}
        </div>

        {/* Categories */}
        {displayedCategories.map(cat => (
          <section
            key={cat.slugId}
            id={cat.slugId}
            className="pub-section screenshots-section"
            aria-labelledby={`cat-${cat.slugId}-title`}
          >
            <h2 id={`cat-${cat.slugId}-title`} className="pub-h2 screenshots-cat-title">
              {isTr ? cat.titleTr : cat.titleEn}
            </h2>
            <div className="screenshots-grid">
              {cat.shots.map(shot => (
                <figure
                  key={shot.file}
                  className="screenshots-figure"
                  onClick={() => setLightbox({
                    src: `${import.meta.env.BASE_URL}screenshots/${shot.file}`,
                    caption: isTr ? shot.captionTr : shot.captionEn,
                  })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && setLightbox({
                    src: `${import.meta.env.BASE_URL}screenshots/${shot.file}`,
                    caption: isTr ? shot.captionTr : shot.captionEn,
                  })}
                  aria-label={isTr
                    ? `Büyüt: ${shot.captionTr}`
                    : `Enlarge: ${shot.captionEn}`}
                >
                  <div className="screenshots-img-wrap">
                    <img
                      src={`${import.meta.env.BASE_URL}screenshots/${shot.file}`}
                      alt={isTr ? shot.captionTr : shot.captionEn}
                      className="screenshots-img"
                      loading="lazy"
                    />
                    <div className="screenshots-img-overlay" aria-hidden="true">
                      <span className="screenshots-zoom-icon">⤢</span>
                    </div>
                  </div>
                  <figcaption className="screenshots-caption">
                    {isTr ? shot.captionTr : shot.captionEn}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="pub-section land-demo-cta" aria-labelledby="screenshots-cta-title">
          <h2 id="screenshots-cta-title" className="pub-h2">
            {isTr ? 'Uygulamayı Canlı Deneyin' : 'Try the Application Live'}
          </h2>
          <p className="pub-sub">
            {isTr
              ? 'Demo ortamında SpotWeldPro AI\'ı kendiniz keşfedin.'
              : 'Explore SpotWeldPro AI yourself in the demo environment.'}
          </p>
          <div className="pub-cta">
            <a
              href="https://spotweldpro-ai-demo.onrender.com/login"
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isTr ? 'Canlı Demo\'ya Git' : 'Open Live Demo'}
            </a>
            <Link to="/features" className="btn btn-secondary">
              {isTr ? 'Özellikleri Gör' : 'View Features'}
            </Link>
          </div>
          <p className="screenshots-demo-note">
            {isTr
              ? 'Demo; demo@spotweldpro.com / demo1234 ile giriş yapılabilir. Üretim verisi içermez.'
              : 'Demo login: demo@spotweldpro.com / demo1234. Contains no production data.'}
          </p>
        </section>

      </main>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="screenshots-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          onKeyDown={e => e.key === 'Escape' && setLightbox(null)}
          tabIndex={-1}
        >
          <div className="screenshots-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="screenshots-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label={isTr ? 'Kapat' : 'Close'}
            >
              ✕
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="screenshots-lightbox-img"
            />
            <p className="screenshots-lightbox-caption">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </PublicLayout>
  )
}
