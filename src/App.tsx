import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock3,
  Users,
  MessageSquare,
  Moon,
  TrendingUp,
  ShieldCheck,
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  CalendarDays,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Period = "Июнь" | "Июль" | "Август";
type FunnelType = "warm" | "hot";

const periods: Record<
  Period,
  { contacts: number; hot: number; growth: string }
> = {
  Июнь: { contacts: 92, hot: 9, growth: "Стартовая точка" },
  Июль: { contacts: 127, hot: 14, growth: "+38% к июню" },
  Август: { contacts: 176, hot: 18, growth: "+39% к июлю" },
};

const warmFunnel = [
  { name: "Начали диалог", value: 64, note: "из 100 контактов" },
  { name: "Заказ / предоплата", value: 18, note: "из 100 контактов" },
  { name: "Полная оплата за 14 дней", value: 7, note: "из 100 контактов" },
];
const hotFunnel = [
  { name: "Начали диалог", value: 82, note: "из 100 заявок" },
  { name: "Заказ / предоплата", value: 61, note: "из 100 заявок" },
  { name: "Полная оплата за 14 дней", value: 43, note: "из 100 заявок" },
];

const trendData = [
  { month: "Июнь", contacts: 92, hot: 9 },
  { month: "Июль", contacts: 127, hot: 14 },
  { month: "Август", contacts: 176, hot: 18 },
];

function Metric({
  label,
  value,
  suffix,
  detail,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string;
  suffix?: string;
  detail: string;
  icon: typeof Users;
  tone?: "default" | "green" | "orange";
}) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}>
        <Icon size={18} />
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">
        {value}
        <span>{suffix}</span>
      </div>
      <div className="metric-detail">{detail}</div>
    </article>
  );
}

function App() {
  const [period, setPeriod] = useState<Period>("Август");
  const [funnelType, setFunnelType] = useState<FunnelType>("warm");
  const [team, setTeam] = useState(7);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const current = periods[period];
  const funnel = funnelType === "warm" ? warmFunnel : hotFunnel;

  const load = 48 / team;
  const utilization = (load / 7) * 100;
  const status = load > 7 ? "deficit" : load > 5.95 ? "balance" : "reserve";
  const statusText =
    status === "deficit"
      ? "Дефицит мощности"
      : status === "balance"
        ? "Рабочий баланс"
        : "Есть резерв";
  const statusDescription =
    status === "deficit"
      ? "Команда не успевает обработать текущий объём в пределах полезной смены."
      : status === "balance"
        ? "Мощности хватает на текущий поток, но запас на пики и отсутствие сотрудников минимален."
        : "Остаётся запас мощности для неравномерного потока и краткосрочных пиков.";

  const periodInsight = useMemo(() => {
    if (period === "Июнь") return "Базовый уровень потока в начале наблюдения.";
    if (period === "Июль") return "Поток заметно вырос относительно июня.";
    return "За три месяца поток почти удвоился: нагрузку уже нельзя планировать по июньскому уровню.";
  }, [period]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="NovaSkill, наверх">
          <span className="brand-mark">N</span>
          <span>
            novaskill<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="topbar-right">
          <span className="report-label">
            <span className="live-dot" /> ОПЕРАЦИОННЫЙ ОТЧЁТ
          </span>
          <span className="report-date">ИЮНЬ — АВГУСТ 2026</span>
        </div>
      </header>

      <section className="hero section-anchor" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> РЕШЕНИЕ ДЛЯ КОММЕРЧЕСКОГО
            ДИРЕКТОРА
          </div>
          <h1>
            Свой отдел продаж:
            <span className="text-line" />
            <em>пора переходить?</em>
          </h1>
          <p className="hero-lead">
            Поток растёт, а большая часть обращений приходит вечером. Разбираем,
            какая команда нужна NovaSkill, чтобы не терять горячие заявки.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#staff">
              Рассчитать команду <ArrowRight size={16} />
            </a>
            <span className="hero-footnote">
              <ShieldCheck size={15} /> Расчёт на условных данных CRM
            </span>
          </div>
        </div>
        <div className="hero-decision">
          <div className="decision-top">
            <span className="decision-kicker">ПРЕДВАРИТЕЛЬНЫЙ ВЫВОД</span>
            <span className="decision-icon">
              <Sparkles size={17} />
            </span>
          </div>
          <div className="decision-title">
            Переходить —<span className="text-line" />
            <span>поэтапно</span>
          </div>
          <p>
            Сформировать собственную команду и начать с контролируемого
            перехода, сохранив резерв на запусковые пики.
          </p>
          <div className="decision-divider" />
          <div className="decision-stats">
            <div>
              <span className="text-strong">10</span>
              <span>
                менеджеров
                <span className="text-line" />
                базовый штат
              </span>
            </div>
            <div>
              <span className="text-strong">12</span>
              <span>
                менеджеров
                <span className="text-line" />с резервом
              </span>
            </div>
          </div>
          <div className="decision-note">
            При графике 5/2 · резерв 20% — модельное допущение
          </div>
        </div>
      </section>

      <section className="metrics-section">
        <div className="section-heading compact-heading">
          <div>
            <div className="eyebrow">01 / КЛЮЧЕВЫЕ ПОКАЗАТЕЛИ</div>
            <h2>Поток растёт быстрее команды?</h2>
          </div>
          <div
            className="period-switch"
            role="group"
            aria-label="Выбрать период"
          >
            {(Object.keys(periods) as Period[]).map((p) => (
              <button
                key={p}
                className={period === p ? "period-btn active" : "period-btn"}
                onClick={() => setPeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="metrics-grid">
          <Metric
            label="Тёплые контакты / день"
            value={String(current.contacts)}
            detail={period === "Август" ? "+91% к июню" : current.growth}
            icon={Users}
            tone="green"
          />
          <Metric
            label="Горячие заявки / день"
            value={String(current.hot)}
            detail="Потенциально готовы к покупке"
            icon={Zap}
            tone="orange"
          />
          <Metric
            label="Вечерний поток"
            value="64%"
            detail="Контактов приходят с 18:30 до 22:30"
            icon={Moon}
          />
          <Metric
            label="Первое касание"
            value="8 ч 40 мин"
            detail="Медианное время ответа сейчас"
            icon={Clock3}
            tone="orange"
          />
        </div>
        <div className="period-insight">
          <TrendingUp size={16} />
          <span>{periodInsight}</span>
          <span className="insight-side">{current.growth}</span>
        </div>
      </section>

      <section className="content-grid">
        <article className="panel trend-panel">
          <div className="panel-heading">
            <div>
              <div className="eyebrow">02 / ДИНАМИКА</div>
              <h2>Обращений становится больше</h2>
              <p>Среднее количество новых обращений и горячих заявок в день.</p>
            </div>
            <span className="panel-tag">3 месяца</span>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-dot green-dot" /> Тёплые контакты
            </span>
            <span>
              <i className="legend-dot orange-dot" /> Горячие заявки
            </span>
          </div>
          <div className="trend-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendData}
                margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="contactsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#43866d" stopOpacity={0.19} />
                    <stop
                      offset="100%"
                      stopColor="#43866d"
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e9ece6" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#858c84", fontSize: 13 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#858c84", fontSize: 13 }}
                />
                <Tooltip
                  contentStyle={{
                    border: "1px solid #e8ebe4",
                    borderRadius: 12,
                    fontSize: 13,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="contacts"
                  name="Тёплые контакты"
                  stroke="#43866d"
                  strokeWidth={2.5}
                  fill="url(#contactsFill)"
                />
                <Area
                  type="monotone"
                  dataKey="hot"
                  name="Горячие заявки"
                  stroke="#d58a50"
                  strokeWidth={2.5}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="launch-callout">
            <div className="launch-icon">
              <Zap size={17} />
            </div>
            <div>
              <span className="text-strong">Запуск меняет масштаб</span>
              <span>
                В среднем 420 контактов в день, максимум — 690. Пик горячих
                заявок — 86 за день.
              </span>
            </div>
          </div>
        </article>

        <article className="panel funnel-panel">
          <div className="panel-heading">
            <div>
              <div className="eyebrow">03 / ВОРОНКА</div>
              <h2>Где теряется конверсия</h2>
              <p>Доля контактов, дошедших до каждого этапа.</p>
            </div>
          </div>
          <div className="funnel-switch" role="group" aria-label="Тип воронки">
            <button
              className={funnelType === "warm" ? "active" : ""}
              onClick={() => setFunnelType("warm")}
            >
              Тёплые контакты
            </button>
            <button
              className={funnelType === "hot" ? "active" : ""}
              onClick={() => setFunnelType("hot")}
            >
              Горячие заявки
            </button>
          </div>
          <div className="funnel-list">
            {funnel.map((item, index) => (
              <div className="funnel-item" key={item.name}>
                <div className="funnel-meta">
                  <span>
                    {String(index + 1).padStart(2, "0")}{" "}
                    <span className="text-bold">{item.name}</span>
                  </span>
                  <span className="text-strong">{item.value}%</span>
                </div>
                <div className="funnel-track">
                  <div
                    className={`funnel-fill funnel-${index}`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
                <span className="funnel-note">{item.note}</span>
              </div>
            ))}
          </div>
          <div className="funnel-bottom">
            <span>Полная оплата за 14 дней</span>
            <span className="text-strong">{funnel[2].value}%</span>
          </div>
        </article>
      </section>

      <section className="content-grid operations-grid">
        <article className="panel response-panel">
          <div className="eyebrow">04 / СКОРОСТЬ РЕАКЦИИ</div>
          <h2>Клиент ждёт слишком долго</h2>
          <p className="panel-description">
            Для входящего спроса важна не только численность команды, но и
            доступность менеджеров в момент обращения.
          </p>
          <div className="response-number">
            8<span>ч</span> 40<span>мин</span>
          </div>
          <div className="response-caption">медиана до первого касания</div>
          <div className="response-bars">
            <div className="response-row">
              <span>Ответ за 15 минут</span>
              <div className="mini-track">
                <i style={{ width: "6%" }} />
              </div>
              <span className="text-bold">6%</span>
            </div>
            <div className="response-row">
              <span>Ответ за 3 рабочих часа</span>
              <div className="mini-track">
                <i style={{ width: "34%" }} />
              </div>
              <span className="text-bold">34%</span>
            </div>
          </div>
          <div className="automation-note">
            <MessageSquare size={17} />
            <span>
              На 65% входящих сообщений сначала отвечает только автоматика.
              Человек подключается позже или не подключается.
            </span>
          </div>
        </article>
        <article className="panel shift-panel">
          <div className="eyebrow">05 / РЕЖИМ РАБОТЫ</div>
          <h2>Нагрузка смещена на вечер</h2>
          <p className="panel-description">
            Команда работает 7 дней в неделю. Пиковая нагрузка запуска обычно
            длится 2 дня.
          </p>
          <div className="time-window">
            <div
              className="time-axis"
              role="img"
              aria-label="Шкала с 08:00 до 00:00. Основное окно с 18:30 до 22:30."
            >
              <div className="time-highlight-labels" aria-hidden="true">
                <span className="time-start-label">18:30</span>
                <span className="time-end-label">22:30</span>
              </div>
              <div className="time-track" aria-hidden="true">
                <div className="time-evening" />
              </div>
              <div className="time-labels" aria-hidden="true">
                <span>08:00</span>
                <span>12:00</span>
                <span>16:00</span>
                <span>20:00</span>
                <span>00:00</span>
              </div>
            </div>
          </div>
          <div className="shift-facts">
            <div>
              <span className="text-strong">64%</span>
              <span>обращений вечером</span>
            </div>
            <div>
              <span className="text-strong">7/7</span>
              <span>дней обработки</span>
            </div>
            <div>
              <span className="text-strong">2 дня</span>
              <span>пиковой нагрузки запуска</span>
            </div>
          </div>
          <div className="outsourcing-baseline">
            <div className="baseline-title">Текущая модель подрядчика</div>
            <div className="baseline-grid">
              <div>
                <span className="text-strong">12</span>
                <span>менеджеров в штате</span>
              </div>
              <div>
                <span className="text-strong">9,2</span>
                <span>в среднем в смене</span>
              </div>
              <div>
                <span className="text-strong">96</span>
                <span>попыток звонка / день</span>
              </div>
              <div>
                <span className="text-strong">118</span>
                <span>сообщений / день</span>
              </div>
              <div>
                <span className="text-strong">128 мин</span>
                <span>телефонной активности</span>
              </div>
              <div>
                <span className="text-strong">6,2 ч</span>
                <span>зафиксированной активности</span>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="staff-section section-anchor" id="staff">
        <div className="section-heading staff-heading">
          <div>
            <div className="eyebrow">06 / МОДЕЛЬ ШТАТА</div>
            <h2>Сколько менеджеров нужно?</h2>
            <p>
              Меняйте размер смены — модель пересчитает нагрузку и покажет,
              хватает ли мощности.
            </p>
          </div>
          <div className="staff-answer">
            <span>Базовый штат 5/2</span>
            <span className="text-strong">
              10 <small>человек</small>
            </span>
          </div>
        </div>
        <div className="staff-layout">
          <div className="staff-control panel">
            <div className="control-top">
              <span>Менеджеров одновременно в смене</span>
              <span className="control-value">{team}</span>
            </div>
            <input
              aria-label="Количество менеджеров в смене"
              type="range"
              min="3"
              max="12"
              value={team}
              onChange={(e) => setTeam(Number(e.target.value))}
            />
            <div className="range-labels">
              <span>3 человека</span>
              <span>12 человек</span>
            </div>
            <div className="load-result">
              <div>
                <span>Нагрузка на одного</span>
                <span className="text-strong">
                  {load.toFixed(1).replace(".", ",")} ч
                </span>
                <small>полезной работы в день</small>
              </div>
              <div>
                <span>Загрузка мощности</span>
                <span className="text-strong">{Math.round(utilization)}%</span>
                <small>от 7 полезных часов</small>
              </div>
            </div>
            <div className={`status-box ${status}`}>
              {status === "deficit" ? (
                <AlertTriangle size={18} />
              ) : status === "balance" ? (
                <CheckCircle2 size={18} />
              ) : (
                <ShieldCheck size={18} />
              )}
              <div>
                <span className="text-strong">{statusText}</span>
                <span>{statusDescription}</span>
              </div>
            </div>
            <div className="control-foot">
              <span>Потребность: 48 полезных часов в день</span>
              <span>Ёмкость: 7 ч / менеджер</span>
            </div>
          </div>
          <div className="staff-calculation panel">
            <div className="calc-heading">
              <div>
                <div className="eyebrow">РАСЧЁТ ЧИСЛЕННОСТИ</div>
                <h3>От смены к штату</h3>
              </div>
              <CalendarDays size={20} />
            </div>
            <div className="calc-row">
              <span>Одновременно в смене</span>
              <span className="text-strong">6,9 ≈ 7</span>
            </div>
            <div className="calc-row">
              <span>Потребность в неделю</span>
              <span className="text-strong">48 смен менеджера</span>
            </div>
            <div className="calc-row">
              <span>Штат при графике 5/2</span>
              <span className="text-strong">10 человек</span>
            </div>
            <div className="calc-row highlighted">
              <span>С резервом 20%</span>
              <span className="text-strong">12 человек</span>
            </div>
            <p className="calc-footnote">
              Формула: 48 ч × 7 дней ÷ (7 полезных ч × 5 смен) = 9,6. Резерв 20%
              заложен как плановое допущение на отпуска, болезни и колебания
              нагрузки.
            </p>
          </div>
        </div>
        <div className="assumption-strip">
          <AlertTriangle size={16} />
          <span>
            <span className="text-bold">Важно:</span> расчёт покрывает среднюю
            ежедневную нагрузку. Для запусковых дней (420–690 контактов)
            потребуется отдельный график усиления смен, а не только постоянный
            штат.
          </span>
        </div>
      </section>

      <section className="recommendation-section">
        <div className="recommendation-copy">
          <div className="eyebrow">ИТОГОВОЕ РЕШЕНИЕ</div>
          <h2>
            Контроль над скоростью
            <span className="text-line" />
            важнее, чем просто больше звонков.
          </h2>
          <p>
            Собственная команда позволит управлять вечерними сменами, качеством
            диалога и конверсией на каждом этапе. Но переход стоит проводить
            через пилот, а не одномоментную замену подрядчика.
          </p>
          <button
            className="button button-light"
            onClick={() => setShowRecommendation(true)}
          >
            Показать рекомендацию <ArrowRight size={16} />
          </button>
        </div>
        <div className="recommendation-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="recommendation-core">
            <Users size={30} />
            <span className="text-strong">12</span>
            <span>
              человек
              <span className="text-line" />с резервом
            </span>
          </div>
          <div className="orbit-label label-top">СВОЯ КОМАНДА</div>
          <div className="orbit-label label-bottom">
            КОНТРОЛЬ · СКОРОСТЬ · КАЧЕСТВО
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="brand footer-brand">
          <span className="brand-mark">N</span>
          <span>
            novaskill<span className="brand-dot">.</span>
          </span>
        </div>
        <span>Модельное исследование · Июнь—август 2026</span>
        <span>Все данные условные</span>
      </footer>

      {showRecommendation && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowRecommendation(false);
          }}
        >
          <section
            className="recommendation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="modal-close"
              aria-label="Закрыть"
              onClick={() => setShowRecommendation(false)}
            >
              <X size={20} />
            </button>
            <div className="eyebrow">РЕКОМЕНДАЦИЯ ДЛЯ NOVASKILL</div>
            <h2 id="modal-title">
              Переходить на собственный отдел — поэтапно.
            </h2>
            <p className="modal-intro">
              Причина не только в росте потока. Текущая модель медленно
              подключает человека: медиана первого касания — 8 ч 40 мин, а за 15
              минут отвечают только 6% обращений.
            </p>
            <div className="modal-stats">
              <div>
                <span className="text-strong">10</span>
                <span>
                  базовый штат
                  <span className="text-line" />
                  при графике 5/2
                </span>
              </div>
              <div>
                <span className="text-strong">12</span>
                <span>
                  плановый штат
                  <span className="text-line" />с резервом 20%
                </span>
              </div>
              <div>
                <span className="text-strong">7</span>
                <span>
                  менеджеров
                  <span className="text-line" />
                  одновременно
                </span>
              </div>
            </div>
            <h3>План перехода</h3>
            <ol className="plan-list">
              <li>
                <span className="text-bold">Запустить пилот.</span> Нанять и
                обучить первую группу, начать с вечернего окна 18:30–22:30.
              </li>
              <li>
                <span className="text-bold">Настроить контроль.</span>{" "}
                Отслеживать время первого ответа, долю человеческих касаний и
                конверсию по этапам.
              </li>
              <li>
                <span className="text-bold">Масштабировать.</span> Довести штат
                до 10 человек по базовой модели и предусмотреть резерв до 12.
              </li>
              <li>
                <span className="text-bold">Сохранить страховку.</span> На время
                пилота оставить часть аутсорсинга и отдельно планировать
                усиление в дни запусков.
              </li>
            </ol>
            <div className="modal-caveat">
              <AlertTriangle size={16} />
              <span>
                Перед окончательным решением нужно проверить экономику:
                стоимость найма и обучения, стоимость аутсорсинга и выручку на
                одного менеджера. Этих данных в исходном задании нет.
              </span>
            </div>
            <button
              className="button button-dark modal-done"
              onClick={() => setShowRecommendation(false)}
            >
              Понятно <CheckCircle2 size={16} />
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
