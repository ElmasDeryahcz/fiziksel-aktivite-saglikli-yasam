/* Bağımlılıksız PDF üretici: bir canvas'ı tek sayfalık A4 PDF'e çevirir. */
window.PDF={
 canvasPdf:function(cv){
  var b64=cv.toDataURL('image/jpeg',0.92).split(',')[1],bin=atob(b64),img=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
  var enc=function(s){var a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i)&255;return a};
  var parts=[],off=[],len=0;
  function add(x){var u=typeof x==='string'?enc(x):x;parts.push(u);len+=u.length}
  function obj(n,body){off[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n')}
  add('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  off[4]=len;add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n');add(img);add('\nendstream\nendobj\n');
  var c='q 595 0 0 842 0 0 cm /Im0 Do Q';
  obj(5,'<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream');
  var x=len;add('xref\n0 6\n0000000000 65535 f \n');
  for(var n=1;n<=5;n++)add(('0000000000'+off[n]).slice(-10)+' 00000 n \n');
  add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+x+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'});
 },
 indir:function(blob,ad){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},1500)}
};
