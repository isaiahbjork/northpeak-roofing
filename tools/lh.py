import json,sys
d=json.load(open(sys.argv[1]))
print({k:round((v['score'] or 0)*100) for k,v in d['categories'].items()})
a=d['audits']
for k in ['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index']: print(' ',k,a[k]['displayValue'])
for k,v in a.items():
  if v.get('score') is not None and v['score']<0.9 and v.get('scoreDisplayMode') not in ('informative','notApplicable','manual'): print('  FAIL',k,v.get('displayValue',''),'|',v['title'])
