FROM nginx:1.30.9-alpine

COPY index.html z-bakis-nedir.html vizyon-ve-degerler.html ekibimiz.html aramizakatil.html style.css app.js navigation.js vizyon-ve-degerler.js aramizakatil.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
