import React, { useState } from 'react';

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monthsTE = ['జన','ఫిబ్','మార్','ఏప్రి','మే','జూన్','జూలై','ఆగ','సెప్','అక్టో','నవ','డిసె'];

const calendarData = [
  {
    crop: 'Rice (Paddy)', cropTE: 'వరి', icon: '🌾', color: '#d8f3dc',
    activities: [
      { month: 5, type: 'sow',       label: 'Nursery',       labelTE: 'నారుమడి'        },
      { month: 6, type: 'sow',       label: 'Transplant',    labelTE: 'నాటడం'          },
      { month: 7, type: 'fertilizer',label: 'Fertilizer 1',  labelTE: 'ఎరువు 1'        },
      { month: 8, type: 'fertilizer',label: 'Fertilizer 2',  labelTE: 'ఎరువు 2'        },
      { month: 8, type: 'pest',      label: 'Pest Watch',    labelTE: 'పురుగు నిఘా'   },
      { month: 9, type: 'water',     label: 'Drain Water',   labelTE: 'నీరు తీయడం'    },
      { month: 10,type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
    ]
  },
  {
    crop: 'Cotton', cropTE: 'పత్తి', icon: '🌿', color: '#fce7f3',
    activities: [
      { month: 4, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 5, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 6, type: 'fertilizer',label: 'Fertilizer 1',  labelTE: 'ఎరువు 1'        },
      { month: 7, type: 'pest',      label: 'Pest Watch',    labelTE: 'పురుగు నిఘా'   },
      { month: 8, type: 'fertilizer',label: 'Fertilizer 2',  labelTE: 'ఎరువు 2'        },
      { month: 9, type: 'pest',      label: 'Bollworm Watch',labelTE: 'బొల్వార్మ్ నిఘా'},
      { month: 10,type: 'harvest',   label: 'First Pick',    labelTE: 'మొదటి కోత'      },
      { month: 11,type: 'harvest',   label: 'Second Pick',   labelTE: 'రెండో కోత'      },
    ]
  },
  {
    crop: 'Groundnut', cropTE: 'వేరుశనగ', icon: '🥜', color: '#fef9c3',
    activities: [
      { month: 5, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 6, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 6, type: 'fertilizer',label: 'Gypsum Apply',  labelTE: 'జిప్సమ్'       },
      { month: 7, type: 'pest',      label: 'Leaf Miner',    labelTE: 'ఆకు తొలుచు'    },
      { month: 8, type: 'water',     label: 'Pod Filling',   labelTE: 'కాయ నింపడం'   },
      { month: 9, type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
    ]
  },
  {
    crop: 'Chilli', cropTE: 'మిర్చి', icon: '🌶️', color: '#fee2e2',
    activities: [
      { month: 5, type: 'sow',       label: 'Nursery',       labelTE: 'నారుమడి'        },
      { month: 6, type: 'sow',       label: 'Transplant',    labelTE: 'నాటడం'          },
      { month: 7, type: 'fertilizer',label: 'Fertilizer',    labelTE: 'ఎరువు'          },
      { month: 7, type: 'pest',      label: 'Thrips Watch',  labelTE: 'తొర్రలు నిఘా' },
      { month: 9, type: 'harvest',   label: 'Green Harvest', labelTE: 'పచ్చి కోత'      },
      { month: 11,type: 'harvest',   label: 'Red Harvest',   labelTE: 'ఎర్ర కోత'      },
    ]
  },
  {
    crop: 'Tomato', cropTE: 'టమాటా', icon: '🍅', color: '#fee2e2',
    activities: [
      { month: 9, type: 'sow',       label: 'Nursery',       labelTE: 'నారుమడి'        },
      { month: 10,type: 'sow',       label: 'Transplant',    labelTE: 'నాటడం'          },
      { month: 10,type: 'fertilizer',label: 'Basal Dose',    labelTE: 'మొదటి ఎరువు'   },
      { month: 11,type: 'fertilizer',label: 'Fertilizer 2',  labelTE: 'ఎరువు 2'        },
      { month: 11,type: 'pest',      label: 'Fruit Borer',   labelTE: 'కాయ తొలుచు'    },
      { month: 12,type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
      { month: 0, type: 'harvest',   label: 'Peak Harvest',  labelTE: 'గరిష్ట కోత'    },
    ]
  },
  {
    crop: 'Maize', cropTE: 'మొక్కజొన్న', icon: '🌽', color: '#d8f3dc',
    activities: [
      { month: 5, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 6, type: 'sow',       label: 'Sowing',        labelTE: 'విత్తడం'        },
      { month: 6, type: 'fertilizer',label: 'Basal DAP',     labelTE: 'DAP మొదటి'     },
      { month: 7, type: 'pest',      label: 'FAW Watch',     labelTE: 'FAW నిఘా'       },
      { month: 7, type: 'fertilizer',label: 'Top Dressing',  labelTE: 'పై ఎరువు'      },
      { month: 8, type: 'water',     label: 'Tasseling',     labelTE: 'పూత దశ'         },
      { month: 9, type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
    ]
  },
  {
    crop: 'Onion', cropTE: 'ఉల్లిపాయ', icon: '🧅', color: '#fef9c3',
    activities: [
      { month: 9, type: 'sow',       label: 'Nursery',       labelTE: 'నారుమడి'        },
      { month: 10,type: 'sow',       label: 'Transplant',    labelTE: 'నాటడం'          },
      { month: 11,type: 'fertilizer',label: 'Fertilizer',    labelTE: 'ఎరువు'          },
      { month: 11,type: 'pest',      label: 'Thrips',        labelTE: 'తొర్రలు'       },
      { month: 1, type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
    ]
  },
  {
    crop: 'Turmeric', cropTE: 'పసుపు', icon: '💛', color: '#fef9c3',
    activities: [
      { month: 4, type: 'sow',       label: 'Planting',      labelTE: 'నాటడం'          },
      { month: 5, type: 'sow',       label: 'Planting',      labelTE: 'నాటడం'          },
      { month: 7, type: 'fertilizer',label: 'Fertilizer 1',  labelTE: 'ఎరువు 1'        },
      { month: 9, type: 'fertilizer',label: 'Fertilizer 2',  labelTE: 'ఎరువు 2'        },
      { month: 1, type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
      { month: 2, type: 'harvest',   label: 'Harvest',       labelTE: 'కోత'            },
    ]
  },
];

const typeConfig = {
  sow:        { color:'#16a34a', bg:'#d1fae5', icon:'🌱', label:'Sowing',      labelTE:'విత్తడం'     },
  fertilizer: { color:'#d97706', bg:'#fef9c3', icon:'💊', label:'Fertilizer',  labelTE:'ఎరువు'       },
  pest:       { color:'#dc2626', bg:'#fee2e2', icon:'🐛', label:'Pest Watch',  labelTE:'పురుగు నిఘా' },
  harvest:    { color:'#7c3aed', bg:'#ede9fe', icon:'🌾', label:'Harvest',     labelTE:'కోత'         },
  water:      { color:'#0284c7', bg:'#e0f2fe', icon:'💧', label:'Irrigation',  labelTE:'నీటిపారుదల' },
};

export default function CropCalendarPage({ language }) {
  const isTe = language === 'te';
  const [selectedCrop, setSelectedCrop] = useState('all');
  const currentMonth = new Date().getMonth();

  const displayCrops = selectedCrop === 'all' ? calendarData : calendarData.filter(c => c.crop === selectedCrop);

  const getThisMonthActivities = () => {
    const acts = [];
    calendarData.forEach(c => {
      c.activities.filter(a => a.month === currentMonth).forEach(a => {
        acts.push({ crop: isTe ? c.cropTE : c.crop, icon: c.icon, activity: isTe ? a.labelTE : a.label, type: a.type });
      });
    });
    return acts;
  };

  return (
    <div style={s.root}>
      <div style={s.inner}>
        <div style={s.header}>
          <h2 style={s.title}>{isTe ? '📅 పంట క్యాలెండర్' : '📅 Crop Calendar'}</h2>
          <p style={s.sub}>{isTe ? 'నెలవారీ విత్తన, ఎరువు, కోత షెడ్యూల్' : 'Month-wise sowing, fertilizer & harvest schedule'}</p>
        </div>

        {/* This month alert */}
        <div style={s.thisMonthCard}>
          <div style={s.thisMonthHeader}>
            <span style={s.thisMonthIcon}>📍</span>
            <h3 style={s.thisMonthTitle}>
              {isTe ? `ఈ నెల (${monthsTE[currentMonth]}) చేయవలసినవి:` : `This Month (${months[currentMonth]}) — What To Do:`}
            </h3>
          </div>
          <div style={s.thisMonthGrid}>
            {getThisMonthActivities().length > 0
              ? getThisMonthActivities().map((a, i) => (
                <div key={i} style={{ ...s.thisMonthItem, background: typeConfig[a.type]?.bg || '#f3f4f6' }}>
                  <span style={s.thisMonthItemIcon}>{a.icon}</span>
                  <div>
                    <div style={s.thisMonthItemCrop}>{a.crop}</div>
                    <div style={{ ...s.thisMonthItemAct, color: typeConfig[a.type]?.color }}>
                      {typeConfig[a.type]?.icon} {a.activity}
                    </div>
                  </div>
                </div>
              ))
              : <p style={{ color:'#6b7280', fontSize:14 }}>{isTe ? 'ఈ నెల ప్రత్యేక కార్యకలాపాలు లేవు.' : 'No special activities this month.'}</p>
            }
          </div>
        </div>

        {/* Legend */}
        <div style={s.legend}>
          {Object.entries(typeConfig).map(([key, val]) => (
            <span key={key} style={{ ...s.legendItem, background: val.bg, color: val.color }}>
              {val.icon} {isTe ? val.labelTE : val.label}
            </span>
          ))}
        </div>

        {/* Crop filter */}
        <div style={s.filterRow}>
          <button style={{ ...s.filterBtn, ...(selectedCrop === 'all' ? s.filterBtnOn : {}) }} onClick={() => setSelectedCrop('all')}>
            {isTe ? 'అన్నీ' : 'All Crops'}
          </button>
          {calendarData.map(c => (
            <button key={c.crop} style={{ ...s.filterBtn, ...(selectedCrop === c.crop ? s.filterBtnOn : {}) }}
              onClick={() => setSelectedCrop(c.crop)}>
              {c.icon} {isTe ? c.cropTE : c.crop}
            </button>
          ))}
        </div>

        {/* Calendar grid */}
        {displayCrops.map((cropItem, ci) => (
          <div key={ci} style={{ ...s.cropCalCard, borderLeft: `4px solid ${Object.values(typeConfig)[0].color}` }}>
            <div style={s.cropCalHeader}>
              <span style={s.cropCalIcon}>{cropItem.icon}</span>
              <h3 style={s.cropCalName}>{isTe ? cropItem.cropTE : cropItem.crop}</h3>
            </div>
            <div style={s.calGrid}>
              {months.map((month, mi) => {
                const acts = cropItem.activities.filter(a => a.month === mi);
                const isCurrentMonth = mi === currentMonth;
                return (
                  <div key={mi} style={{ ...s.calCell, ...(isCurrentMonth ? s.calCellCurrent : {}) }}>
                    <div style={s.calCellMonth}>{isTe ? monthsTE[mi] : month}</div>
                    {acts.length > 0
                      ? acts.map((a, ai) => (
                        <div key={ai} style={{ ...s.activityTag, background: typeConfig[a.type]?.bg, color: typeConfig[a.type]?.color }}>
                          {typeConfig[a.type]?.icon} {isTe ? a.labelTE : a.label}
                        </div>
                      ))
                      : <div style={s.emptyCell}>—</div>
                    }
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const s = {
  root: { flex:1, overflowY:'auto', padding:20, background:'#f8fdf9' },
  inner: { maxWidth:1000, margin:'0 auto', display:'flex', flexDirection:'column', gap:20 },
  header: { textAlign:'center' },
  title: { fontFamily:"'Space Grotesk',sans-serif", fontSize:22, fontWeight:700, color:'#1b4332', marginBottom:6 },
  sub: { color:'#6b7280', fontSize:14 },
  thisMonthCard: { background:'linear-gradient(135deg,#1b4332,#2d6a4f)', borderRadius:16, padding:'20px 22px' },
  thisMonthHeader: { display:'flex', alignItems:'center', gap:10, marginBottom:16 },
  thisMonthIcon: { fontSize:24 },
  thisMonthTitle: { fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#fff' },
  thisMonthGrid: { display:'flex', flexWrap:'wrap', gap:10 },
  thisMonthItem: { display:'flex', alignItems:'center', gap:10, borderRadius:12, padding:'10px 14px', flex:'0 0 auto' },
  thisMonthItemIcon: { fontSize:22 },
  thisMonthItemCrop: { fontSize:12, color:'#374151', fontWeight:600 },
  thisMonthItemAct: { fontSize:13, fontWeight:700 },
  legend: { display:'flex', flexWrap:'wrap', gap:8 },
  legendItem: { padding:'5px 12px', borderRadius:20, fontSize:12, fontWeight:600 },
  filterRow: { display:'flex', flexWrap:'wrap', gap:8 },
  filterBtn: { padding:'7px 14px', borderRadius:20, border:'1.5px solid #d1d5db', background:'#fff', color:'#6b7280', fontSize:12, fontWeight:500, cursor:'pointer', fontFamily:"'Tiro Telugu','DM Sans',sans-serif" },
  filterBtnOn: { background:'#2d6a4f', borderColor:'#2d6a4f', color:'#fff' },
  cropCalCard: { background:'#fff', borderRadius:16, padding:'18px', border:'1px solid #e5e7eb', boxShadow:'0 2px 12px rgba(27,67,50,0.06)' },
  cropCalHeader: { display:'flex', alignItems:'center', gap:10, marginBottom:14 },
  cropCalIcon: { fontSize:24 },
  cropCalName: { fontFamily:"'Space Grotesk',sans-serif", fontSize:16, fontWeight:700, color:'#1b4332' },
  calGrid: { display:'grid', gridTemplateColumns:'repeat(12,1fr)', gap:4 },
  calCell: { background:'#f8fdf9', borderRadius:8, padding:'6px 4px', textAlign:'center', minHeight:70, border:'1px solid #e5e7eb' },
  calCellCurrent: { background:'#d8f3dc', border:'2px solid #2d6a4f' },
  calCellMonth: { fontSize:10, fontWeight:700, color:'#6b7280', marginBottom:4 },
  activityTag: { fontSize:9, padding:'2px 4px', borderRadius:4, marginBottom:2, fontWeight:600, lineHeight:1.4 },
  emptyCell: { color:'#d1d5db', fontSize:12, marginTop:8 },
};
