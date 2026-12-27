export const APP_HTML = String.raw`<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fff7fc">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="manifest" href="/manifest.webmanifest?v=3">
<link rel="icon" type="image/jpeg" sizes="32x32" href="/app-icons/creamyu-32.jpg?v=5">
<link rel="apple-touch-icon" sizes="180x180" href="/app-icons/creamyu-180.jpg?v=5">
<title>CREAMYU — เติมเกมออนไลน์</title>
<meta name="description" content="CREAMYU ร้านเติมเกมออนไลน์ เติมง่าย สะดวก ปลอดภัย พร้อมบริการตลอด 24 ชั่วโมง">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" rel="stylesheet">
<script src="https://accounts.google.com/gsi/client" async defer></script>
<meta property="fb:app_id" content="1480343214071763">
<style>
:root{--pink:#e879b5;--pink2:#f5a9d1;--purple:#9275d5;--purple2:#b9a5ef;--ink:#30283a;--muted:#897f91;--line:#f0e7f1;--soft:#fff7fc;--white:#fff;--shadow:0 18px 55px rgba(116,76,128,.10);--radius:22px}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#fff;color:var(--ink);font-family:'Prompt',sans-serif;font-size:14px;line-height:1.65}button,input,textarea,select{font:inherit}button{cursor:pointer}a{color:inherit;text-decoration:none}.wrap{width:min(1160px,calc(100% - 40px));margin:auto}.top-strip{height:5px;background:linear-gradient(90deg,var(--pink),var(--purple))}.site-header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.9);backdrop-filter:blur(16px);border-bottom:1px solid rgba(236,224,239,.8)}.nav{height:76px;display:flex;align-items:center;gap:28px}.brand{display:flex;align-items:center;gap:10px;font-size:21px;font-weight:700;letter-spacing:.2px}.brand-mark{width:42px;height:42px;border-radius:15px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--pink),var(--purple));box-shadow:0 7px 18px #d6a1d2aa}.brand-mark i{font-size:18px}.nav-links{display:flex;align-items:center;gap:24px;margin-left:24px;color:#786f81}.nav-links a:hover{color:var(--pink)}.nav-spacer{flex:1}.btn{border:0;border-radius:14px;padding:11px 18px;font-weight:600;transition:.18s;display:inline-flex;align-items:center;justify-content:center;gap:9px}.btn:hover{transform:translateY(-1px);filter:brightness(.99)}.btn-primary{color:#fff;background:linear-gradient(110deg,var(--pink),var(--purple));box-shadow:0 8px 20px #d28aca38}.btn-soft{color:#9a5d99;background:#fff0f8;border:1px solid #f7ddec}.btn-outline{background:white;border:1px solid var(--line);color:#63586c}.btn-plain{background:transparent;color:#776b82;padding:8px 10px}.btn-danger{background:#fff0f0;color:#bb4d64}.btn-small{padding:8px 12px;border-radius:11px;font-size:12px}.hero{padding:54px 0 34px}.hero-card{overflow:hidden;position:relative;border-radius:32px;padding:54px 56px;background:linear-gradient(115deg,#fff1f8 0%,#f7f0ff 58%,#f0edff 100%);display:grid;grid-template-columns:1.25fr .75fr;align-items:center;min-height:335px}.hero-copy{position:relative;z-index:2}.hero-copy h1{font-weight:var(--hero-title-weight,700)}.hero-copy p{font-weight:var(--hero-copy-weight,500)}.hero-actions .btn{font-weight:var(--hero-button-weight,600)}
.hero-card.has-custom-background{display:block;background-color:#f7f0f5;background-image:none}
.hero-card.has-custom-background::after{content:"";position:absolute;inset:0;z-index:0;background-image:var(--hero-bg-image);background-size:cover;background-repeat:no-repeat;background-position:var(--hero-bg-position,center center);transform:scale(var(--hero-bg-zoom,1));transform-origin:center;pointer-events:none}
.hero-card.has-custom-background::before{content:"";position:absolute;inset:0;z-index:1;background:var(--hero-overlay-color,#fff);opacity:var(--hero-overlay-opacity,.2);pointer-events:none}
.hero-card.has-custom-background .hero-copy{position:relative;z-index:2;max-width:100%}
.hero-card.has-custom-background .hero-art{display:none}
.hero-card.has-custom-background .hero-copy h1{color:var(--hero-title-color,#2d2334);font-size:clamp(25px,min(var(--hero-title-size,50px),calc(7vw + 9px)),60px);font-weight:var(--hero-title-weight,700)}
.hero-card.has-custom-background .hero-copy p{color:var(--hero-copy-color,#65596d);font-size:clamp(13px,var(--hero-copy-size,15px),24px);font-weight:var(--hero-copy-weight,500)}
.hero-card.has-custom-background .hero-actions .btn{font-size:calc(14px * var(--hero-button-scale,1));font-weight:var(--hero-button-weight,600);padding:calc(13px * var(--hero-button-scale,1)) calc(21px * var(--hero-button-scale,1))}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border-radius:99px;background:#fff;border:1px solid #f5e1ef;color:#a45c9a;font-size:12px;font-weight:500}.hero h1{font-size:clamp(32px,4vw,50px);line-height:1.22;margin:17px 0 12px;letter-spacing:-1px}.hero h1 span{color:#b45f9f}.hero p{max-width:510px;color:#817589;font-size:15px;margin:0 0 26px}.hero-actions{display:flex;gap:12px;flex-wrap:wrap}.hero-art{height:230px;display:flex;align-items:center;justify-content:center;position:relative}.orb{position:absolute;border-radius:50%;background:#fff9;box-shadow:0 20px 50px #c2a0d344}.orb.one{width:205px;height:205px}.orb.two{width:145px;height:145px;background:linear-gradient(145deg,#efacd4,#b9a5ef);opacity:.85}.hero-console{z-index:2;width:152px;height:152px;border-radius:38px;background:linear-gradient(145deg,#fff,#f8dcf0);box-shadow:0 18px 42px #ba83c14d;display:grid;place-items:center;color:#a45c9a;font-size:68px;transform:rotate(-8deg)}.float-tag{position:absolute;z-index:3;background:white;border:1px solid #fff;border-radius:14px;padding:9px 13px;color:#7e6b8d;box-shadow:var(--shadow);font-size:12px}.float-tag.a{top:20px;right:5px}.float-tag.b{bottom:10px;left:4px}.section{padding:32px 0}.section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:19px}.section-kicker{font-family:'Outfit','Prompt',sans-serif;color:#b97794;font-size:12px;font-weight:700;letter-spacing:1.05px;line-height:1.45;text-transform:uppercase}.section h2{font-size:24px;margin:3px 0 0;letter-spacing:-.3px}.section-sub{color:var(--muted);margin:5px 0 0}.country-tabs{display:flex;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;padding:5px 2px 12px;margin:8px 0 14px;scrollbar-width:thin;border-bottom:1px solid #eee7ed}.country-tab{flex:0 0 auto;border:0;background:transparent;color:#827884;padding:10px 15px 12px;font:inherit;font-size:14px;font-weight:700;white-space:nowrap;border-bottom:3px solid transparent;border-radius:10px 10px 0 0;cursor:pointer}.country-tab.active{color:#b97794;border-bottom-color:#b97794;background:linear-gradient(180deg,transparent,#fff5fa)}.country-tabs:empty{display:none}.game-search{display:block;position:relative;width:100%;margin:0 0 16px}.game-search>i{position:absolute;display:grid;place-items:center;left:18px;top:50%;width:20px;height:20px;transform:translateY(-50%);color:#9b8c9b;font-size:17px;line-height:1;pointer-events:none;z-index:2}.game-search input{appearance:none;-webkit-appearance:none;display:block;width:100%;height:58px;border:1px solid #eadde7;border-radius:17px;background:#fff;padding:0 18px 0 52px;color:var(--ink);font:inherit;text-align:left;line-height:normal;outline:0;box-shadow:0 6px 20px rgba(112,67,91,.035);transition:border-color .18s,box-shadow .18s}.game-search input:focus{border-color:#c68faa;box-shadow:0 0 0 3px rgba(185,119,148,.12)}.game-search input::placeholder{color:#a59aa6;text-align:left}.game-search input::-webkit-search-decoration,.game-search input::-webkit-search-cancel-button,.game-search input::-webkit-search-results-button,.game-search input::-webkit-search-results-decoration{-webkit-appearance:none;appearance:none}.game-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.game-card{border:1px solid var(--line);border-radius:20px;background:white;padding:17px;box-shadow:0 7px 24px rgba(111,77,118,.035);transition:.2s;min-width:0}.game-card:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:#edcce4}.game-cover{height:112px;border-radius:15px;background:linear-gradient(135deg,#fff0f7,#f0ebff);display:grid;place-items:center;position:relative;overflow:hidden}.game-cover img{width:100%;height:100%;object-fit:cover}.game-cover i{font-size:34px;color:#bd7cad}.game-card h3{font-size:15px;margin:13px 0 2px}.game-card p{font-size:12px;color:var(--muted);margin:0;min-height:22px}.game-bottom{display:flex;justify-content:space-between;align-items:center;margin-top:13px}.game-tag{font-size:10px;color:#a269a0;background:#fff2f9;padding:4px 8px;border-radius:8px}.game-bottom .btn{padding:7px 11px;font-size:11px}.game-card.card-style-soft{background:#fcf7f9;border-color:#f0e3e9}.game-card.card-style-contrast{background:#f6f3fa;border-color:#e7e0ef}.game-cover img{display:block}.game-card-preview{max-width:280px;margin:8px auto 2px}.game-preview-note{font-size:11px;color:var(--muted);text-align:center;margin-top:7px}.banner-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}.promo{border-radius:22px;padding:23px 25px;background:linear-gradient(110deg,#fff0f8,#f7f0ff);display:flex;align-items:center;justify-content:space-between;gap:10px;overflow:hidden}.promo.alt{background:linear-gradient(110deg,#f4f0ff,#fdf2fa)}.promo h3{font-size:17px;margin:0 0 4px}.promo p{color:#887d92;margin:0;font-size:12px}.promo i{font-size:35px;color:#c17ab0;opacity:.8}.contact-card{border:1px solid var(--line);border-radius:22px;padding:22px 24px;display:flex;align-items:center;justify-content:space-between;gap:20px;background:#fff}
.admin-game-info{display:flex;align-items:center;gap:13px;min-width:0;flex:1}
.admin-game-thumb{width:58px;height:58px;flex:0 0 58px;border-radius:15px;overflow:hidden;display:grid;place-items:center;background:linear-gradient(145deg,#fff1f7,#f2eaf8);border:1px solid var(--line);color:#b97794}
.admin-game-thumb img{display:block;width:100%;height:100%;object-fit:cover}
.admin-game-thumb span{display:grid;place-items:center;width:100%;height:100%;font-size:23px}
.admin-game-actions{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;min-width:0}
.admin-game-actions .btn{white-space:nowrap}
.admin-permission-groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0}
.admin-permission-group{border:1px solid var(--line);border-radius:16px;padding:13px;background:#fff;min-width:0}
.admin-permission-group h4{margin:0 0 8px;font-size:13px;color:#5c4b62}
.admin-permission-check{display:flex;align-items:flex-start;gap:8px;padding:6px 0;font-size:12px;color:#6d6272;line-height:1.5}
.admin-permission-check input{margin:3px 0 0;accent-color:#b97794;flex:0 0 auto}
.admin-management-card{border:1px solid var(--line);border-radius:18px;padding:15px;background:#fff;margin:12px 0}
.admin-management-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.admin-management-row>div:first-child{min-width:0}
.admin-invite-result{border:1px solid #e8d6e1;border-radius:16px;padding:15px;background:#fff8fb;margin:14px 0}
.admin-invite-result input{width:100%;min-width:0;border:1px solid var(--line);border-radius:11px;padding:11px;color:var(--ink);background:#fff;margin:8px 0;overflow-wrap:anywhere}
.admin-permission-count{color:var(--muted);font-size:11px}
@media(max-width:600px){.admin-permission-groups{grid-template-columns:1fr}.admin-management-row{align-items:flex-start;flex-direction:column}.admin-management-row .btn{width:100%}}

@media(max-width:600px){
 .admin-game-info{display:grid;grid-template-columns:54px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;gap:10px;width:100%}
 .admin-game-thumb{width:54px;height:54px;flex-basis:54px}
 .admin-game-info>div:nth-child(2){min-width:0;overflow-wrap:anywhere}
 .admin-game-info>div:nth-child(2) strong{display:block;overflow-wrap:anywhere}
 .admin-game-actions{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
 .admin-game-actions .btn{width:100%;min-width:0;padding:9px 7px;justify-content:center;white-space:nowrap}
 .admin-game-row{gap:12px}
}
.contact-info{display:flex;gap:14px;align-items:center}.contact-icon{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;background:#f9eafa;color:#a875bf;font-size:19px}.footer{margin-top:50px;padding:30px 0 38px;background:#fff9fd;border-top:1px solid var(--line);color:#877c8e}.footer-inner{display:flex;justify-content:space-between;gap:20px;align-items:center}.footer-links{display:flex;gap:17px;flex-wrap:wrap;font-size:12px}.footer small{font-size:12px}.page-shell{min-height:68vh;padding:44px 0}.auth-wrap{max-width:485px;margin:0 auto}.auth-card,.content-card,.panel-card{background:#fff;border:1px solid var(--line);box-shadow:var(--shadow);border-radius:26px;padding:30px}.auth-brand{text-align:center;margin-bottom:24px}.auth-brand .brand{justify-content:center}.auth-brand p{color:var(--muted);margin:6px 0 0}.auth-card h1{font-size:24px;margin:0 0 5px}.auth-desc{color:var(--muted);margin:0 0 23px}.field{display:grid;gap:7px;margin:14px 0}.field label{font-size:12px;font-weight:600;color:#675c70}.field input,.field textarea,.field select{width:100%;border:1px solid #e9e0eb;border-radius:13px;padding:12px 14px;outline:0;color:var(--ink);background:#fff;min-height:46px}.field textarea{min-height:110px;resize:vertical}.field input:focus,.field textarea:focus,.field select:focus{border-color:#d69bc9;box-shadow:0 0 0 3px #f9eafa}.input-wrap{position:relative}.input-wrap input{padding-right:46px}.eye-btn{position:absolute;right:8px;top:5px;border:0;background:transparent;color:#a49aa9;width:36px;height:36px}.help{font-size:11px;color:var(--muted)}.strength{height:6px;border-radius:10px;background:#f0eaf1;overflow:hidden;margin-top:5px}.strength span{display:block;height:100%;width:0;background:#df8eae;transition:.2s}.strength-label{font-size:11px;color:var(--muted);margin-top:4px}.match-msg{font-size:11px;min-height:17px}.check-line{display:flex;align-items:flex-start;gap:9px;color:#6f6578;font-size:12px;margin:17px 0}.check-line input{margin-top:4px;accent-color:#bd75ad}.text-link{color:#ad67a4;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.divider{display:flex;align-items:center;gap:12px;color:#aaa0ad;font-size:11px;margin:18px 0}.divider:before,.divider:after{content:'';height:1px;background:var(--line);flex:1}.google-btn{width:100%;height:46px;border:1px solid #e9e0eb;border-radius:13px;background:#fff;color:#4e4654;font-weight:500;display:flex;align-items:center;justify-content:center;gap:10px}.google-btn i{color:#4285f4}.auth-bottom{text-align:center;color:var(--muted);font-size:12px;margin:20px 0 0}.content-card{max-width:900px;margin:0 auto}.content-card h1{font-size:26px;margin:0 0 14px}.rich-content{line-height:1.9;color:#5f5668}.rich-content h2,.rich-content h3{color:#44384d;margin:22px 0 7px}.rich-content p{margin:8px 0}.rich-content ul{padding-left:22px}.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:16px}.data-table{width:100%;border-collapse:collapse;min-width:680px}.data-table th,.data-table td{padding:13px 14px;text-align:left;border-bottom:1px solid var(--line);font-size:12px;white-space:nowrap}.data-table th{background:#fff8fc;color:#7c6b80;font-weight:600}.data-table tr:last-child td{border-bottom:0}.status{display:inline-flex;padding:5px 9px;border-radius:8px;font-size:10px;background:#f3edf8;color:#84699a}.email-verified-badge{display:inline-flex!important;flex-direction:row;align-items:center!important;justify-content:center;gap:7px;min-height:38px;height:38px;box-sizing:border-box;font-size:14px;line-height:1!important;padding:0 12px;white-space:nowrap;vertical-align:middle;text-align:center}.email-verified-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 17px;width:17px;height:17px;min-width:17px;min-height:17px;margin:0;padding:0;line-height:0!important}.email-verified-icon i{display:block!important;width:17px;height:17px;font-size:17px;line-height:17px!important;text-align:center;margin:0;padding:0;transform:translateY(0);}.email-verified-text{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto;font-size:14px;line-height:17px!important;height:17px;margin:0;padding:0;letter-spacing:0;white-space:nowrap}.status.pending{background:#fff4df;color:#ad7a36}.status.ok{background:#eaf8ef;color:#4d9264}.status.bad{background:#fff0f1;color:#b45a6d}
.order-contact-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.order-contact-actions .btn{white-space:nowrap}
.btn-line-contact{background:#06c755;color:#fff;border:1px solid #06c755}
.btn-line-contact:hover{background:#05b84e;color:#fff;filter:brightness(.98)}
.btn-line-contact i{font-size:14px}.empty{padding:38px;text-align:center;color:var(--muted)}.empty i{font-size:30px;color:#d2bdd6;margin-bottom:10px}.admin-layout{display:grid;grid-template-columns:215px 1fr;gap:20px}.admin-side{border:1px solid var(--line);border-radius:20px;padding:12px;height:max-content;background:white}.admin-side button{width:100%;border:0;background:transparent;text-align:left;padding:11px 12px;border-radius:12px;color:#786e81;font-size:12px}.admin-side button.active,.admin-side button:hover{background:#fff0f8;color:#a45696}.admin-main{min-width:0}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px}.stat{border:1px solid var(--line);border-radius:17px;padding:16px;background:#fff}.stat span{color:var(--muted);font-size:11px}.stat strong{display:block;font-size:22px;margin-top:3px}.admin-section{display:none}.admin-section.active{display:block}.panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.panel-head h2{font-size:19px;margin:0}.modal-backdrop{position:fixed;inset:0;background:rgba(38,25,46,.42);backdrop-filter:blur(5px);z-index:50;display:none;align-items:center;justify-content:center;padding:20px}.modal-backdrop.show{display:flex}.modal{width:min(570px,100%);max-height:min(88vh,850px);overflow:auto;background:#fff;border-radius:24px;padding:27px;box-shadow:0 25px 100px #27132e44;position:relative}.modal-close{position:absolute;right:17px;top:16px;border:0;background:#f8f1f8;border-radius:10px;width:34px;height:34px;color:#8b7e91}.modal h2{font-size:21px;margin:0 42px 5px 0}.modal-desc{color:var(--muted);font-size:12px;margin:0 0 18px}.notice-box{padding:13px 15px;border-radius:13px;background:#fff8e8;color:#8c703e;font-size:12px}.review-success-modal{width:min(650px,100%)!important;max-height:94dvh!important;padding:0!important;overflow-y:auto!important;border:1px solid #ecd9f2!important;border-radius:30px!important;background:linear-gradient(145deg,#fffaff 0%,#fbf2ff 52%,#fff2fa 100%)!important;box-shadow:0 25px 90px rgba(73,40,105,.28)!important}
#modal-root.review-open .modal-close{z-index:6;top:13px;right:13px;width:40px;height:40px;border:1px solid #f0e4f2;background:rgba(255,255,255,.94);box-shadow:0 4px 15px rgba(90,60,110,.12)}
.review-success-wrap{padding:20px 25px 26px;text-align:center;color:#34264c}
.review-success-art{height:156px;position:relative;display:grid;place-items:center;margin:0 auto 5px;overflow:hidden}
.review-success-art:before{content:"";position:absolute;width:min(310px,94%);height:86px;border:8px solid #e4c9fa;border-radius:50%;transform:rotate(-12deg);opacity:.72}
.review-success-bag{position:relative;z-index:1;width:116px;height:108px;border-radius:25px 25px 31px 31px;background:linear-gradient(135deg,#efb0ff 0%,#bf63e5 43%,#8331c0 100%);display:grid;place-items:center;color:#fff;box-shadow:inset 5px 6px 11px rgba(255,255,255,.3),inset -8px -10px 15px rgba(64,22,103,.2),0 18px 30px rgba(148,73,196,.3);transform:perspective(420px) rotateY(-7deg) rotate(-4deg)}
.review-success-bag:before{content:"";position:absolute;width:43px;height:35px;border:9px solid #d99df3;border-bottom:0;border-radius:28px 28px 0 0;top:-27px;box-shadow:0 -2px 5px rgba(255,255,255,.2)}
.review-success-bag:after{content:"";position:absolute;z-index:0;left:9px;right:9px;top:9px;height:49%;border-radius:18px 18px 48% 48%;background:linear-gradient(135deg,rgba(255,255,255,.4),rgba(255,255,255,.025));transform:skewY(-8deg);pointer-events:none}
.review-success-bag .review-bag-lock{position:relative;z-index:2;font-size:37px;color:#fff;text-shadow:0 3px 1px rgba(70,30,104,.17);filter:drop-shadow(0 4px 5px rgba(67,24,104,.22));transform:translateY(2px)}
.review-bag-shine{position:absolute;z-index:2;left:35%;bottom:14px;width:30%;height:5px;border-radius:99px;background:rgba(255,255,255,.44);box-shadow:0 1px 3px rgba(79,31,111,.1)}
.review-success-check{position:absolute;z-index:3;right:calc(50% - 84px);bottom:9px;width:53px;height:53px;border:5px solid #fff;border-radius:50%;display:grid;place-items:center;color:white;background:linear-gradient(145deg,#cf7bea,#8739c1);font-size:23px;box-shadow:0 7px 18px rgba(114,47,159,.26),inset 2px 2px 5px rgba(255,255,255,.3)}
.review-success-spark{position:absolute;color:#ee9bcf;font-size:27px}.review-success-spark.one{left:calc(50% - 150px);top:27px}.review-success-spark.two{right:calc(50% - 154px);top:10px;color:#f3bb52}
.review-order-title{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;margin:4px 0 20px;font-size:clamp(22px,4vw,31px);font-weight:800;line-height:1.35}
.review-order-check{display:grid;place-items:center;width:46px;height:46px;flex:0 0 46px;border-radius:50%;color:#fff;background:linear-gradient(145deg,#dc7be7,#8f42d3);font-size:22px}
.review-order-number{display:inline-flex;align-items:center;padding:5px 14px;border-radius:99px;background:#eedcff;color:#8644b5;font-size:18px;font-weight:800}
.review-order-card{display:flex;align-items:center;gap:13px;padding:13px 15px;border:1px solid #ead8f4;border-radius:21px;background:rgba(255,255,255,.78);box-shadow:0 8px 22px rgba(108,66,137,.07);text-align:left}
.review-order-image{width:74px;height:74px;flex:0 0 74px;border-radius:16px;display:grid;place-items:center;overflow:hidden;color:#a35ec4;background:linear-gradient(145deg,#f8e8ff,#fbe8f4);font-size:28px}
.review-order-image img{width:100%;height:100%;object-fit:cover}
.review-order-copy{flex:1;min-width:0}.review-order-copy strong{display:block;font-size:19px;color:#39294e}.review-order-copy span{display:block;color:#85758e;font-size:13px;overflow-wrap:anywhere}
.review-order-price{flex:0 0 auto;padding:8px 13px;border-radius:99px;background:#f2dafa;color:#a54c99;font-weight:800;font-size:15px;white-space:nowrap}
.review-prompt-heading{display:block;width:100%;margin:19px auto 2px!important;text-align:center;font-size:clamp(22px,4vw,28px);font-weight:800;line-height:1.28;color:#37244e}
.review-prompt-subtitle{width:100%;margin:0 auto 14px;text-align:center;color:#796b87;font-size:14px}
.review-rating-stars{display:flex;justify-content:center;gap:7px;margin:9px 0 5px}
.review-star{display:grid;place-items:center;width:47px;height:47px;border:1px solid #e6d7ed;border-radius:15px;background:#fff;color:#c8b8d1;font-size:25px;transition:.15s}
.review-star.active{color:#ffc34e;background:#fff8e7;border-color:#f3ce80;transform:translateY(-2px);box-shadow:0 5px 13px rgba(220,167,64,.16)}
.review-rating-label{min-height:22px;color:#a16ab1;font-size:12px;font-weight:600}
.review-textarea{display:block;width:100%;min-height:92px;resize:vertical;margin:9px 0 14px;padding:13px 15px;border:1px solid #e8d9ee;border-radius:16px;background:rgba(255,255,255,.9);color:#493852;font:inherit;outline:0}
.review-textarea:focus{border-color:#b879d7;box-shadow:0 0 0 3px rgba(170,104,207,.12)}
.review-thanks{padding:10px 13px;margin:0 0 14px;border-radius:99px;background:#f9e4f5;color:#985394;font-size:13px;font-weight:600}
.review-submit-button,.review-facebook-button{display:flex;align-items:center;justify-content:center;gap:10px;width:min(100%,430px);min-height:55px;margin:0 auto;border-radius:99px;font:inherit;font-size:17px;font-weight:800;text-decoration:none;cursor:pointer}
.review-submit-button{border:0;color:#fff;background:linear-gradient(110deg,#c25ce2,#7131ba);box-shadow:0 10px 22px rgba(127,57,174,.25)}
.review-submit-button:disabled{opacity:.48;cursor:not-allowed}
.review-facebook-button{min-height:48px;margin-top:10px;border:1px solid #d9c4ed;background:#fff;color:#6c42a3;font-size:14px}
.review-success-foot{margin:14px 0 0;color:#8d7e95;font-size:11px}
.review-card{border:1px solid var(--line);border-radius:18px;background:#fff;padding:16px;margin:12px 0}
.review-card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.review-card-stars{color:#e7ad38;letter-spacing:2px}.review-card-meta{font-size:11px;color:var(--muted)}
.review-card-text{margin:10px 0 0;color:#62566b;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8}
.public-review-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.public-review-card{min-width:0;padding:18px;border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 7px 24px rgba(111,77,118,.045)}
.public-review-user{display:flex;align-items:center;gap:11px;min-width:0}
.public-review-avatar{width:44px;height:44px;flex:0 0 44px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:linear-gradient(145deg,#fbe6f4,#eee5ff);color:#9865ad;font-size:18px;font-weight:700}
.public-review-avatar img{width:100%;height:100%;display:block;object-fit:cover}
.public-review-user-copy{min-width:0;flex:1}
.public-review-user-copy strong{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.public-review-date{color:var(--muted);font-size:11px}
.public-review-stars{margin:12px 0 8px;color:#e7ad38;letter-spacing:2px;font-size:16px}
.public-review-product{padding:8px 10px;border-radius:11px;background:#fff6fb;color:#91658d;font-size:11px;line-height:1.6;overflow-wrap:anywhere}
.public-review-product i{margin-right:5px}
.public-review-text{margin:11px 0 0;color:#62566b;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;font-size:13px}
.public-review-actions{text-align:center;margin-top:18px}
.public-review-empty{padding:26px;border:1px dashed #eaddeb;border-radius:18px;text-align:center;color:var(--muted);background:#fffbfe}
.public-review-load-more{margin:16px auto 0;display:flex}
@media(max-width:850px){.public-review-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.public-review-grid{grid-template-columns:1fr}.public-review-card{padding:15px}}
@media(max-width:600px){.review-success-modal{width:calc(100% - 18px)!important;max-height:92dvh!important;border-radius:24px!important}.review-success-wrap{padding:14px 14px 20px}.review-success-art{height:136px}.review-success-art:before{width:min(290px,96%);height:72px;border-width:7px}.review-success-bag{width:98px;height:92px;border-radius:22px 22px 27px 27px}.review-success-bag:before{width:37px;height:31px;border-width:8px;top:-23px}.review-success-bag .review-bag-lock{font-size:32px}.review-bag-shine{bottom:12px;height:4px}.review-success-check{width:45px;height:45px;right:calc(50% - 76px);bottom:6px;font-size:18px}.review-order-title{gap:8px;margin-bottom:14px}.review-order-check{width:38px;height:38px;flex-basis:38px;font-size:18px}.review-order-number{font-size:14px;padding:4px 10px}.review-order-card{gap:9px;padding:10px}.review-order-image{width:56px;height:56px;flex-basis:56px;font-size:22px}.review-order-copy strong{font-size:15px}.review-order-copy span{font-size:11px}.review-order-price{font-size:12px;padding:6px 9px}.review-prompt-heading{font-size:22px;margin:17px auto 2px!important;text-align:center}.review-prompt-subtitle{font-size:12px}.review-star{width:43px;height:43px;font-size:22px}.review-textarea{min-height:82px}.review-submit-button{min-height:52px;font-size:15px}.review-facebook-button{min-height:46px;font-size:13px}}
.toast{position:fixed;z-index:80;left:50%;top:50%;transform:translate(-50%,-46%) scale(.97);width:min(440px,calc(100% - 30px));padding:27px;border-radius:22px;background:#fff;box-shadow:0 25px 100px #27132e55;border:1px solid #f2e7f1;opacity:0;pointer-events:none;transition:.2s;text-align:center}.toast.show{opacity:1;transform:translate(-50%,-50%) scale(1);pointer-events:auto}.toast-icon{height:54px;width:54px;border-radius:18px;background:#fff0f8;color:#bf72ab;display:grid;place-items:center;font-size:21px;margin:0 auto 13px}.toast h3{margin:0 0 5px;font-size:18px}.toast p{margin:0 0 18px;color:var(--muted);font-size:12px}.toast .btn{min-width:120px}.slip-preview{max-width:100%;max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:13px}.qr-image{width:210px;height:210px;object-fit:contain;padding:10px;border:1px solid var(--line);border-radius:16px;display:block;margin:10px auto}.payment-methods{display:grid;gap:12px;margin:14px 0}.payment-methods{display:grid;gap:12px;margin:14px 0}.bank-select-current{width:100%;min-height:64px;padding:12px 14px;border:1px solid var(--line);border-radius:15px;background:#fff;display:flex;align-items:center;gap:12px;text-align:left;color:var(--ink)}.bank-brand-logo{width:46px;height:46px;flex:0 0 46px;object-fit:contain;display:block;background:#fff;border:1px solid #eee8ef;border-radius:10px;padding:5px}.bank-select-current .bank-placeholder{color:var(--muted)}.bank-select-list{display:grid;gap:6px;max-height:52vh;overflow:auto;padding:2px}.bank-group-label{position:sticky;top:0;z-index:1;background:#fbf8fb;padding:9px 8px 5px;color:var(--muted);font-size:12px;font-weight:700}.bank-option{width:100%;display:flex;align-items:center;gap:12px;text-align:left;padding:9px;border:1px solid var(--line);background:#fff;border-radius:12px;color:var(--ink)}.bank-option:active,.bank-option:hover{background:#fff6fa;border-color:#d8b0c5}.bank-option .bank-option-name{min-width:0;display:grid;gap:2px}.bank-option .bank-option-name strong{font-size:13px}.bank-option .bank-option-name small{font-size:11px;color:var(--muted)}.payment-bank-brand{display:flex;align-items:center;gap:12px;padding-bottom:9px}.payment-bank-logo{width:52px;height:52px;object-fit:contain;border:1px solid var(--line);border-radius:12px;background:#fff;padding:5px}.payment-wallet-brand{display:flex;align-items:center;gap:13px;padding-bottom:9px}.payment-wallet-logo{width:96px;height:96px;flex:0 0 96px;object-fit:contain;display:block;background:#fff;border:1px solid var(--line);border-radius:13px;padding:4px}.payment-wallet-settings-logo{width:58px;height:58px;flex:0 0 58px;object-fit:contain;display:inline-block;vertical-align:middle;background:#fff;border:1px solid var(--line);border-radius:11px;padding:3px;margin-right:9px}.payment-method-card{border:1px solid var(--line);border-radius:16px;padding:14px;background:#fff}.payment-method-card h3{font-size:15px;margin:0 0 8px}.payment-method-card .payment-note{font-size:12px;color:var(--muted);margin-top:8px}.payment-method-qr{width:min(220px,100%);aspect-ratio:1/1;object-fit:contain;display:block;margin:10px auto;padding:8px;border:1px solid var(--line);border-radius:14px;background:#fff}.payment-copy-row{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:9px 0;border-top:1px solid var(--line);font-size:13px}.payment-copy-row strong{overflow-wrap:anywhere}.payment-copy-btn{width:36px;height:36px;flex:0 0 36px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--accent);display:inline-grid;place-items:center}.payment-qr-preview{max-width:190px;max-height:190px;object-fit:contain;display:block;border:1px solid var(--line);border-radius:13px;padding:8px;background:#fff;margin:9px 0}.payment-upload-row{display:grid;gap:8px;padding:10px 0;border-top:1px solid var(--line)}.payment-upload-row .help{margin:0}.mobile-menu{display:none}
@media(max-width:850px){.nav{height:66px}.nav-links{display:none}.hero-card{padding:36px 30px;grid-template-columns:1.2fr .8fr}.game-grid{grid-template-columns:repeat(3,1fr)}.admin-layout{grid-template-columns:1fr}.admin-side{display:flex;overflow:auto;gap:4px}.admin-side button{white-space:nowrap;width:auto}.stats{grid-template-columns:repeat(3,1fr)}}
@media(max-width:600px){.wrap{width:min(100% - 28px,1160px)}.nav{gap:10px}.brand{font-size:18px}.brand-mark{width:37px;height:37px}.nav .btn{padding:9px 11px;font-size:11px}.hero{padding:25px 0 15px}.hero-card{display:block;padding:28px 23px 17px;border-radius:24px}.hero h1{font-size:33px}.hero p{font-size:13px}.hero-art{height:130px;margin-top:5px}.orb.one{width:125px;height:125px}.orb.two{width:90px;height:90px}.hero-console{width:88px;height:88px;border-radius:24px;font-size:40px}.float-tag{font-size:10px;padding:6px 9px}.float-tag.a{right:9px;top:4px}.float-tag.b{bottom:3px;left:12px}.section{padding:23px 0}.section h2{font-size:20px}.section-head{align-items:start}.game-grid{grid-template-columns:repeat(2,1fr);gap:10px}.game-card{padding:10px;border-radius:16px}.game-cover{height:92px}.game-card h3{font-size:13px}.game-card p{font-size:10px}.game-bottom .btn{font-size:10px;padding:6px 8px}.banner-row{grid-template-columns:1fr}.promo{padding:18px}.contact-card{align-items:flex-start;flex-direction:column}.footer-inner{align-items:flex-start;flex-direction:column}.page-shell{padding:25px 0}.auth-card,.content-card,.panel-card{padding:21px;border-radius:21px}.stats{grid-template-columns:1fr 1fr}.stats .stat:last-child{grid-column:span 2}.modal{padding:22px}.admin-side button{font-size:11px;padding:9px}.panel-head{align-items:flex-start;flex-direction:column}}

.top-strip{background:#b97794}
.brand-mark{background:#b97794;box-shadow:0 5px 14px rgba(112,67,91,.16)}
.btn-primary{background:#b97794;box-shadow:0 5px 14px rgba(112,67,91,.16)}
.hero-card{background:#faf4f5;border:1px solid #f0e4e8;box-shadow:none}
.hero h1 span{color:#b97794}
.hero-art .orb.one{background:#fff;border:1px solid #f1e4e9;box-shadow:none}
.hero-art .orb.two{background:#eedde5;opacity:.85}
.hero-console{background:#fff;border:1px solid #f0e4e8;box-shadow:0 10px 25px rgba(100,66,83,.08);color:#b97794}
.float-tag{box-shadow:0 7px 18px rgba(70,48,61,.07);border:1px solid #f0e7eb}
.promo,.promo.alt{background:#fbf7f7;border:1px solid #f0e8e9}
.game-card:hover{box-shadow:0 10px 24px rgba(80,55,67,.08);border-color:#e5ccd5}
.admin-side button.active,.admin-side button:hover{background:#f8edf1;color:#985b76}
.bottom-nav{display:none}
.announce-toolbar{display:flex;flex-wrap:wrap;gap:6px;padding:9px;border:1px solid var(--line);border-radius:13px 13px 0 0;background:#fbf8f9}
.announce-toolbar button{border:1px solid #eee4e8;background:#fff;border-radius:8px;min-width:34px;height:34px;color:#655765}
.announce-editor{min-height:240px;border:1px solid var(--line);border-top:0;border-radius:0 0 13px 13px;padding:15px;outline:0;line-height:1.8}
.announce-editor:focus{border-color:#d6a5b8;box-shadow:0 0 0 3px #f8edf1}
.announce-preview{border:1px solid var(--line);border-radius:14px;padding:16px;background:#fff;line-height:1.8}
.announce-preview table{width:100%;border-collapse:collapse}
.announce-preview th,.announce-preview td{border:1px solid #ddd;padding:7px}
.announce-list-item{border:1px solid var(--line);border-radius:17px;padding:17px 18px;background:#fff;margin:10px 0}
.announcement-attachment{border:1px solid var(--line);border-radius:14px;padding:12px;margin:12px 0;background:#fff}
.announcement-attachment iframe{display:block;width:100%;height:min(68vh,720px);border:0;border-radius:9px;background:#f5f5f5}
.announcement-attachment img{display:block;max-width:100%;max-height:70vh;object-fit:contain;margin:8px auto;border-radius:9px}

.pdf-viewer{margin-top:9px;border:1px solid #e9e3ea;border-radius:14px;overflow:hidden;background:#f7f6f8}
.pdf-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:9px;background:#fff;border-bottom:1px solid #e9e3ea}
.pdf-page-controls,.pdf-zoom-controls{display:flex;align-items:center;gap:6px}
.pdf-control{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:1px solid #e9e1e8;border-radius:9px;background:#fff;color:#8f5878}
.pdf-control:disabled{opacity:.45}
.pdf-page-input{width:48px;height:34px;border:1px solid #e9e1e8;border-radius:8px;text-align:center;font:inherit;color:#453b49;padding:3px}
.pdf-zoom-label{min-width:48px;text-align:center;font-size:13px;font-variant-numeric:tabular-nums;color:#493d4b}
.pdf-fit-control{height:34px;padding:0 10px;border:1px solid #eadde5;border-radius:9px;background:#fbf2f7;color:#945d7b;font:inherit;font-size:12px}
.pdf-viewer-status{padding:8px 12px;text-align:center;color:#847b87;font-size:12px;background:#f7f6f8}
.pdf-viewer-status:empty{display:none}
.pdf-stage{height:min(68vh,760px);min-height:280px;overflow:auto;overscroll-behavior:contain;background:#e9e8ec;padding:12px 8px}
.pdf-canvas-wrap{width:max-content;min-width:100%;display:flex;justify-content:center}
.pdf-canvas-wrap canvas{display:block;max-width:none;background:#fff;box-shadow:0 2px 10px rgba(30,25,35,.16)}
@media(max-width:520px){.pdf-toolbar{justify-content:center}.pdf-page-controls,.pdf-zoom-controls{justify-content:center}.pdf-stage{height:62vh;min-height:260px;padding:10px 6px}}

@media(max-width:760px){
 body{padding-bottom:calc(88px + env(safe-area-inset-bottom))}
 .bottom-nav{position:fixed;z-index:45;left:12px;right:12px;bottom:calc(9px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,1fr);align-items:center;gap:3px;padding:8px 6px;border:1px solid rgba(255,255,255,.8);border-radius:24px;background:rgba(255,255,255,.84);backdrop-filter:blur(22px) saturate(1.35);-webkit-backdrop-filter:blur(22px) saturate(1.35);box-shadow:0 9px 30px rgba(52,34,48,.14)}
 .bottom-nav button{border:0;background:transparent;border-radius:15px;min-height:53px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#786c79;font-size:10px;font-weight:500}
 .bottom-nav button i{font-size:17px}
 .bottom-nav button:active,.bottom-nav button.current{background:#f7edf1;color:#9f607b}
 .admin-side{border-radius:16px}
 .announcement-attachment iframe{height:62vh}
}



.provider-social-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}
.provider-login-btn{min-height:48px;display:flex;align-items:center;gap:9px;padding:8px 11px;border:1px solid #eadfe7;border-radius:12px;background:#fff;color:#453b49;text-align:left;font:inherit;font-weight:600}
.provider-login-btn:disabled{opacity:.52;background:#faf8fa}
.provider-login-btn small{margin-left:auto;color:#a49aa6;font-size:10px;font-weight:400}
.provider-mark{width:34px;height:34px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;background:#f6edf2;color:#9c6482;font-size:18px;flex-shrink:0;font-weight:700}
.provider-facebook{background:#eaf1ff;color:#1877f2}
.provider-discord{background:#eeefff;color:#5865f2}
.provider-line{background:#e9f8ef;color:#06c755;font-size:12px}
.provider-x{background:#f0f0f0;color:#111}
.provider-tiktok{background:#f7eef3;color:#111}
.provider-steam{background:#eaf0f6;color:#17406a}
.provider-roblox{background:#f0f0f0;color:#111}
.provider-google{background:#f6edf2;color:#9c6482}
.social-login-section{margin:16px 0}
.connected-accounts-card{margin-top:20px}
.connected-provider-list{margin-top:14px}
.connected-provider-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0;border-top:1px solid var(--line)}
.connected-provider-info{display:flex;align-items:center;gap:10px;min-width:0}
.connected-provider-info>div{min-width:0}
.connected-provider-info .help{overflow-wrap:anywhere}
.connected-provider-action{display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0}
.connected-provider-action .btn{white-space:nowrap}
.google-link-button{display:flex;justify-content:flex-end}
@media(max-width:520px){.provider-social-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.provider-login-btn{padding:7px;font-size:13px}.connected-provider-row{align-items:flex-start}.connected-provider-action{max-width:52%}.connected-provider-action .btn{font-size:11px}}

.email-link-card{margin-top:24px;padding:20px;border:1px solid var(--line);border-radius:18px;background:#fffdfd}
.email-link-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.email-link-head h2{margin:2px 0 0;font-size:18px}
.email-address{margin:12px 0 4px;color:#51465b;font-weight:600;overflow-wrap:anywhere}
.email-address i{color:#ad6e9b;margin-right:7px}
.email-otp-panel{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}
.email-otp-panel .btn{margin-top:5px}
@media(max-width:600px){.email-link-card{padding:16px}.email-link-head{align-items:flex-start;flex-direction:column}}

.google-signin-host{width:100%;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.google-signin-render{width:100%;min-height:44px;display:flex;justify-content:center;overflow:visible}
.google-signin-render iframe{max-width:100%}
#google-signin-status{width:100%;color:#9a8292;line-height:1.5}
/* Mobile and installed-app layout fixes */
html,body{width:100%;max-width:100%;overflow-x:hidden}
#app{width:100%;min-width:0;overflow-x:clip}
.page-shell,.wrap,.admin-layout,.admin-main{min-width:0;max-width:100%}
img,video,iframe,canvas{max-width:100%}
@media(max-width:760px){
 .wrap{width:calc(100% - 24px);max-width:1160px}.nav{height:auto;min-height:62px;padding-top:8px;padding-bottom:8px;gap:8px}
 .brand{font-size:17px;gap:7px;flex:0 0 auto}.brand-mark{width:36px;height:36px;flex:0 0 36px}.nav-spacer{flex:1;min-width:0}
 #nav-account{min-width:0;max-width:68%;margin-left:auto}#nav-account>div{justify-content:flex-end;gap:5px!important;min-width:0}
 #nav-account>div>span{display:none}#nav-account>div>button:nth-of-type(2),#nav-account>div>button:nth-of-type(3){display:none}
 #nav-account button{padding:8px 9px;min-width:36px;white-space:nowrap}#nav-account>div>button:nth-of-type(4){font-size:10px;padding:7px 8px;max-width:none}
 .admin-layout{grid-template-columns:minmax(0,1fr);gap:12px}.admin-side{max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;white-space:nowrap}.admin-side button{flex:0 0 auto}
 .panel-head{flex-wrap:wrap}.content-card,.panel-card{min-width:0}.table-wrap{max-width:100%;overscroll-behavior-x:contain}.appeal-identity input[readonly]{font-size:13px}
}
@media(display-mode:standalone){
 html,body{min-height:100%;width:100%;overflow-x:hidden}.site-header{padding-top:env(safe-area-inset-top)}.nav{min-height:calc(62px + env(safe-area-inset-top))}
 body{padding-bottom:calc(96px + env(safe-area-inset-bottom))}.bottom-nav{bottom:calc(8px + env(safe-area-inset-bottom))}
 .page-shell{padding-top:clamp(18px,4vw,34px);padding-bottom:clamp(24px,5vw,42px)}.wrap{width:calc(100% - 24px)}
}
.account-restriction-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:calc(16px + env(safe-area-inset-top)) 14px calc(16px + env(safe-area-inset-bottom));background:rgba(37,26,40,.58);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);overflow-y:auto}
.restriction-card{width:min(480px,100%);max-height:100%;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:24px;padding:24px;box-shadow:0 25px 90px rgba(32,20,40,.26);text-align:center}
.restriction-symbol{width:58px;height:58px;margin:0 auto 12px;border-radius:20px;display:grid;place-items:center;background:#fff0f2;color:#b44c68;font-size:24px}
.restriction-card h2{margin:4px 0 6px;font-size:22px}.restriction-copy{margin:0;color:var(--muted);font-size:13px}
.restriction-reason{padding:13px 15px;margin-top:12px;border:1px solid var(--line);border-radius:14px;background:#fffafd;text-align:left;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere}.restriction-reason strong{display:block;margin-bottom:4px}
.restriction-countdown{margin-top:18px;padding:15px;background:#fff7fc;border:1px solid var(--line);border-radius:15px}
.restriction-countdown span,.restriction-countdown small{display:block;color:var(--muted);font-size:12px}.restriction-countdown strong{display:block;font-size:22px;color:#9f607b;margin:6px 0}.restriction-countdown small{line-height:1.6}
.appeal-identity{padding:14px;border:1px solid var(--line);border-radius:16px;background:#fffafd;margin:18px 0}.appeal-identity .field{margin:10px 0}.appeal-identity input[readonly]{background:#f8f5f7;color:#615867}.appeal-status{margin-top:18px;padding:17px;border:1px solid var(--line);border-radius:15px;background:#fffafd}

.mfa-qr-code{width:236px;height:236px;margin:16px auto;display:flex;align-items:center;justify-content:center;padding:12px;background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden}
.mfa-qr-code img,.mfa-qr-code canvas{max-width:210px;max-height:210px}
.mfa-secret-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.mfa-secret-row code{padding:10px 12px;background:#f8f4f8;border:1px solid var(--line);border-radius:10px;letter-spacing:1px;overflow-wrap:anywhere;flex:1}
.mfa-recovery-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0}
.mfa-recovery-code{display:block;padding:10px;text-align:center;background:#faf6fa;border:1px solid var(--line);border-radius:10px;font-weight:600;letter-spacing:.8px}
@media(max-width:420px){.mfa-recovery-grid{grid-template-columns:1fr 1fr}.mfa-qr-code{width:220px;height:220px}}

.brand-mark img{width:100%;height:100%;object-fit:contain;border-radius:inherit;display:block}
/* Reuse the website brand image everywhere the default gamepad mark appears. */
html.has-custom-brand-icon i.fa-gamepad{display:inline-block;width:1em;height:1em;vertical-align:middle;line-height:1;font-size:inherit;border-radius:30%;overflow:hidden}
html.has-custom-brand-icon .brand-mark i.fa-gamepad{width:100%;height:100%;border-radius:inherit;overflow:hidden}
html.has-custom-brand-icon i.fa-gamepad::before{content:""!important;display:block!important;width:100%;height:100%;border-radius:inherit;overflow:hidden;background-image:var(--creamyu-brand-icon-url);background-repeat:no-repeat;background-position:center;background-size:cover}
.hero-art.has-custom-hero-image{isolation:isolate}
.hero-art-custom-image{position:relative;z-index:2;width:min(76%,420px);height:100%;max-height:245px;object-fit:contain;filter:drop-shadow(0 12px 25px rgba(100,66,83,.12))}
.hero-art.has-custom-hero-image .orb,.hero-art.has-custom-hero-image .hero-console{display:none}
.hero-art.has-custom-hero-image .float-tag{z-index:3}
.website-image-preview{width:min(100%,360px);height:170px;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:#fbf7f9;margin:9px 0}
.website-image-preview img{max-width:100%;max-height:100%;object-fit:contain}
.website-color-row{display:grid;grid-template-columns:54px minmax(0,1fr);gap:9px;align-items:center}
.website-color-row input[type=color]{width:54px;height:42px;border:1px solid var(--line);border-radius:10px;padding:3px;background:#fff}
.website-palette{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 14px}
.website-color-swatch{width:27px;height:27px;border:2px solid #fff;outline:1px solid #e5dce3;border-radius:50%;padding:0;cursor:pointer}
.website-color-swatch:focus{outline:2px solid #8b6680}
.post-card{border:1px solid var(--line);border-radius:20px;background:#fff;box-shadow:0 7px 24px rgba(111,77,118,.035);padding:16px;margin:12px 0;min-width:0}
.post-head{display:flex;align-items:center;gap:10px;min-width:0}
.post-avatar{width:42px;height:42px;flex:0 0 42px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:#f5e9f0;color:#9e6b88;font-size:17px;font-weight:700;overflow:hidden}
.post-avatar img{width:100%;height:100%;object-fit:cover}
.post-author{min-width:0;flex:1}.post-author strong{display:block;overflow-wrap:anywhere}.post-meta{display:block;font-size:11px;color:var(--muted)}
.post-menu-button{border:0;background:#f8f4f7;color:#796c78;width:36px;height:36px;border-radius:50%;font-size:18px}
.post-content{margin:14px 0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8}
.post-image-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:10px 0;border-radius:14px;overflow:hidden}
.post-image-grid.single{grid-template-columns:1fr}.post-image-grid img{width:100%;max-height:440px;aspect-ratio:4/3;object-fit:cover;background:#faf6f8}
.post-image-grid.single img{aspect-ratio:auto;max-height:560px;object-fit:contain}
.post-actions{display:flex;align-items:center;gap:8px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:9px 0;margin-top:12px}
.post-action-button{flex:1;min-width:0;border:0;background:transparent;color:#726873;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 5px;border-radius:10px;font:inherit;font-weight:600}
.post-action-button:hover{background:#faf4f7}.post-action-button.active{color:#b56f95}
.post-reaction-wrap{position:relative;flex:1;min-width:0}
.post-actions .post-reaction-wrap{flex:.95;min-width:0}
.post-actions>.post-action-button.comment-action{flex:1.55;white-space:nowrap;flex-wrap:nowrap;gap:4px;font-size:12px;letter-spacing:-.2px}
.post-actions>.post-action-button.comment-action .post-action-label,.post-actions>.post-action-button.comment-action .post-comment-count{white-space:nowrap;flex:none}
.post-actions>.post-action-button:not(.comment-action){flex:.85}
.post-page-topbar{display:flex;align-items:center;gap:12px;max-width:760px;margin:0 auto 14px;padding:8px 0}
.post-page-topbar button{width:42px;height:42px;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--ink);font-size:16px}
.post-page-topbar h1{font-size:18px;margin:0;font-weight:700}
.post-card-standalone .post-comments{display:block;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
.post-comments-heading{font-size:16px;font-weight:700;margin:0 0 12px;color:var(--ink)}
.post-reaction-picker{display:none;gap:5px;align-items:center;position:absolute;z-index:4;left:0;bottom:calc(100% + 7px);padding:7px 9px;background:#fff;border:1px solid #eadde6;border-radius:999px;box-shadow:0 8px 28px rgba(40,25,38,.16)}
.post-reaction-picker button{border:0;background:transparent;padding:4px;font-size:21px;border-radius:50%}
.post-reaction-picker button:hover,.post-reaction-picker button.is-selected{background:#f6edf2;transform:scale(1.28)}
.post-reaction-picker button.is-selected{filter:drop-shadow(0 2px 4px rgba(181,111,149,.28))}
.post-reaction-wrap .post-action-button{touch-action:pan-y;user-select:none;-webkit-user-select:none}
.post-reaction-summary{display:flex;gap:8px;align-items:center;color:var(--muted);font-size:11px;margin:7px 0}
.post-comments{margin-top:13px}
.post-comment{display:flex;gap:9px;margin:12px 0;min-width:0}
.post-comment-body{min-width:0;flex:1;background:#f8f5f7;border-radius:14px;padding:9px 12px}
.post-comment-body p{white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0}
.post-comment-image{max-width:min(100%,260px);max-height:220px;object-fit:contain;border-radius:10px;display:block;margin-top:8px}
.post-comment-tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px}
.post-comment-tools button{border:0;background:transparent;color:#8b7887;font:inherit;font-size:11px;padding:2px 3px}
.post-order-private{margin-top:8px;padding:9px 10px;border:1px dashed #c99ab2;border-radius:10px;background:#fff7fb;color:#81516a;font-size:12px}
.post-composer{display:grid;gap:8px;margin-top:12px}
.post-composer textarea{width:100%;min-height:76px;resize:vertical;padding:11px 13px;border:1px solid var(--line);border-radius:13px;font:inherit}
.post-composer-footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.post-composer-footer select{max-width:100%;min-width:0;padding:8px;border:1px solid var(--line);border-radius:10px;background:#fff;font:inherit}
.post-reply-list{margin-left:25px;padding-left:12px;border-left:2px solid #f0e7ed}
.post-admin-row{border:1px solid var(--line);border-radius:15px;padding:12px;margin:9px 0;display:flex;gap:12px;align-items:center;min-width:0}
.post-admin-row>div:first-child{flex:1;min-width:0}
.post-admin-preview-images{display:flex;gap:5px;margin-top:7px}.post-admin-preview-images img{width:50px;height:50px;border-radius:8px;object-fit:cover}
.post-editor-image-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.post-editor-image{position:relative;aspect-ratio:1;background:#faf5f8;border-radius:12px;overflow:hidden}
.post-editor-image img{width:100%;height:100%;object-fit:cover}
.post-editor-image button{position:absolute;right:5px;top:5px;width:27px;height:27px;border:0;border-radius:50%;background:#fff;color:#b64e67;box-shadow:0 2px 8px #0002}
.post-save-button{width:100%;background:#4b4650;color:#fff}
.post-save-button:disabled{background:#e6e1e5;color:#a8a0a7;cursor:not-allowed;box-shadow:none}
.post-preview-card{border:1px solid var(--line);border-radius:15px;padding:13px;background:#fff}
.post-preview-card p{white-space:pre-wrap;overflow-wrap:anywhere}
.post-pinned-label{color:#a86689;font-size:11px;font-weight:600}
@media(max-width:600px){.post-card{padding:12px;border-radius:17px}.post-editor-image-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.post-actions{gap:3px}.post-action-button{font-size:12px}}
.website-palette-group{margin-top:8px}.website-palette-group summary{cursor:pointer;color:#8b6d80;font-size:12px;font-weight:600;padding:7px 0}.website-palette-group[open]{border-top:1px solid var(--line);margin-top:10px;padding-top:5px}.cookie-consent-overlay{position:fixed;inset:0;z-index:1500;display:flex;align-items:center;justify-content:center;padding:28px;background:var(--cookie-overlay-bg,rgba(33,26,54,.62));backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px)}
.cookie-consent-dialog{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(250px,.78fr) minmax(0,1.52fr);gap:30px;align-items:center;width:min(var(--cookie-dialog-width,1260px),calc(100vw - 56px));max-height:calc(100dvh - 56px);overflow:auto;padding:48px 54px 46px;border:1px solid rgba(255,255,255,.92);border-radius:var(--cookie-panel-radius,32px);background:var(--cookie-panel-color,#f7f4ff);box-shadow:0 34px 110px rgba(25,16,47,.35);color:var(--cookie-text-color,#635a73)}
.cookie-consent-dialog:before,.cookie-consent-dialog:after{content:"";position:absolute;z-index:-1;pointer-events:none;border-radius:50%;filter:blur(1px)}
.cookie-consent-dialog:before{width:390px;height:230px;left:-145px;top:-130px;background:radial-gradient(ellipse at 70% 70%,rgba(195,158,255,.46),rgba(217,194,255,.14) 58%,transparent 72%)}
.cookie-consent-dialog:after{width:380px;height:220px;right:-170px;bottom:-150px;background:radial-gradient(ellipse at 35% 35%,rgba(199,169,255,.35),rgba(232,221,255,.1) 62%,transparent 75%)}
.cookie-consent-close{position:absolute;right:22px;top:20px;z-index:3;display:grid;place-items:center;width:56px;height:56px;border:0;border-radius:20px;background:rgba(255,255,255,.64);color:var(--cookie-title-color,#35294f);font-size:29px;cursor:pointer;transition:transform .18s,background .18s}
.cookie-consent-close:hover{transform:rotate(5deg);background:#fff}
.cookie-consent-art{display:flex;align-items:center;justify-content:center;min-width:0;padding:8px 0}
.cookie-consent-art svg{display:block;width:min(100%,410px);height:auto;overflow:visible;filter:drop-shadow(0 20px 24px rgba(104,69,157,.17))}
.cookie-consent-art img{display:block;width:100%;max-width:410px;max-height:390px;object-fit:contain;filter:drop-shadow(0 18px 24px rgba(104,69,157,.16))}
.cookie-consent-content{position:relative;z-index:1;min-width:0;padding:16px 0 4px}
.cookie-consent-content h2{margin:0 52px 13px 0;color:var(--cookie-title-color,#35294f);font-size:clamp(27px,3.2vw,48px);line-height:1.2;letter-spacing:-.035em;font-weight:850}
.cookie-consent-description{margin:0 0 24px;color:var(--cookie-text-color,#625a73);font-size:clamp(15px,1.55vw,24px);line-height:1.65;font-weight:500}
.cookie-consent-info{display:flex;align-items:center;gap:14px;min-height:64px;margin:0 0 28px;padding:13px 20px;border-radius:18px;background:color-mix(in srgb,var(--cookie-accent-color,#b995f2) 13%,white);color:var(--cookie-text-color,#625a73);font-size:clamp(13px,1.1vw,18px);line-height:1.5}
.cookie-consent-info i{flex:0 0 auto;color:var(--cookie-primary-color,#793bd8);font-size:22px}
.cookie-consent-actions{display:flex;gap:18px;align-items:stretch}
.cookie-consent-button{display:flex;align-items:center;justify-content:center;gap:12px;flex:1;min-height:76px;padding:14px 22px;border:1.5px solid var(--cookie-accent-color,#b995f2);border-radius:var(--cookie-button-radius,18px);font:inherit;font-size:clamp(15px,1.5vw,22px);font-weight:800;line-height:1.25;cursor:pointer;transition:transform .18s,box-shadow .18s,filter .18s}
.cookie-consent-button:hover{transform:translateY(-2px);filter:brightness(1.025)}
.cookie-consent-button:focus-visible,.cookie-consent-close:focus-visible,.cookie-consent-link:focus-visible{outline:3px solid rgba(111,66,190,.4);outline-offset:3px}
.cookie-consent-button i{font-size:22px}
.cookie-consent-button-secondary{background:rgba(255,255,255,.72);color:var(--cookie-title-color,#44365f);box-shadow:inset 0 0 0 1px rgba(255,255,255,.65)}
.cookie-consent-button-primary{border-color:var(--cookie-primary-color,#793bd8);background:linear-gradient(135deg,color-mix(in srgb,var(--cookie-primary-color,#793bd8) 78%,#b18aff),var(--cookie-primary-color,#793bd8));color:#fff;box-shadow:0 12px 24px color-mix(in srgb,var(--cookie-primary-color,#793bd8) 26%,transparent)}
.cookie-consent-link{display:inline-flex;align-items:center;gap:6px;margin-top:17px;color:var(--cookie-text-color,#625a73);font-size:12px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.cookie-consent-settings-head{margin-bottom:18px}
.cookie-consent-settings-head h2{margin-bottom:7px}
.cookie-consent-settings-head p{margin:0;color:var(--cookie-text-color,#625a73);font-size:14px;line-height:1.6}
.cookie-consent-category-list{display:grid;gap:10px;margin:18px 0 22px}
.cookie-consent-category{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 16px;border:1px solid rgba(137,111,181,.16);border-radius:16px;background:rgba(255,255,255,.72)}
.cookie-consent-category-copy{min-width:0}
.cookie-consent-category-copy strong{display:block;color:var(--cookie-title-color,#35294f);font-size:14px;font-weight:800}
.cookie-consent-category-copy span{display:block;margin-top:4px;color:var(--cookie-text-color,#625a73);font-size:11px;line-height:1.5}
.cookie-consent-required{flex:0 0 auto;color:#7055a2;font-size:11px;font-weight:800}
.cookie-consent-switch{position:relative;flex:0 0 48px;width:48px;height:28px}
.cookie-consent-switch input{position:absolute;opacity:0;width:1px;height:1px}
.cookie-consent-switch span{position:absolute;inset:0;border-radius:20px;background:#d8d2e1;transition:.18s;cursor:pointer}
.cookie-consent-switch span:before{content:"";position:absolute;width:20px;height:20px;left:4px;top:4px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #34294f30;transition:.18s}
.cookie-consent-switch input:checked+span{background:var(--cookie-primary-color,#793bd8)}
.cookie-consent-switch input:checked+span:before{transform:translateX(20px)}
.cookie-consent-switch input:disabled+span{opacity:.7;cursor:not-allowed}
.cookie-consent-settings-actions{display:flex;gap:10px;flex-wrap:wrap}
.cookie-consent-settings-actions .cookie-consent-button{min-height:56px;font-size:14px;padding:11px 14px}
.cookie-admin-card{margin-top:18px;padding:20px;border:1px solid var(--line);border-radius:20px;background:#fff}
.cookie-admin-card h3{margin:0 0 5px;color:var(--ink);font-size:16px}
.cookie-admin-card>.help{display:block;margin-bottom:14px;line-height:1.6}
.cookie-admin-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}
.cookie-admin-grid .field{min-width:0}
.cookie-admin-grid .field input[type=color]{min-height:46px;padding:5px}
.cookie-admin-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 14px}
.cookie-admin-check{display:flex;gap:9px;align-items:flex-start;padding:12px;border:1px solid var(--line);border-radius:13px;background:#fff}
.cookie-admin-check input{accent-color:#9663ce;margin-top:3px}
.cookie-admin-check strong{display:block;font-size:12px;color:var(--ink)}
.cookie-admin-check small{display:block;color:var(--muted);font-size:10px;margin-top:3px;line-height:1.5}
.cookie-admin-color{display:flex;align-items:center;gap:8px}
.cookie-admin-color input[type=color]{width:48px;min-width:48px;padding:3px}
.cookie-admin-preview-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:10px 0}
.cookie-admin-image{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.cookie-admin-image img{width:92px;height:78px;object-fit:contain;border:1px solid var(--line);border-radius:12px;background:#faf8ff}
@media(max-width:760px){
 .cookie-consent-overlay{padding:12px;align-items:center}
 .cookie-consent-dialog{grid-template-columns:1fr;gap:0;width:min(100%,560px);max-height:calc(100dvh - 24px);padding:22px 20px 20px;border-radius:26px}
 .cookie-consent-close{right:13px;top:12px;width:40px;height:40px;border-radius:14px;font-size:22px}
 .cookie-consent-art{height:142px;padding:0 35px 0 12px}
 .cookie-consent-art svg{width:190px;max-height:140px}
 .cookie-consent-art img{width:190px;height:140px}
 .cookie-consent-content{padding:7px 0 0}
 .cookie-consent-content h2{font-size:26px;margin:0 42px 9px 0}
 .cookie-consent-description{font-size:14px;line-height:1.55;margin-bottom:14px}
 .cookie-consent-info{min-height:48px;margin-bottom:16px;padding:10px 12px;gap:9px;border-radius:13px;font-size:11px}
 .cookie-consent-info i{font-size:17px}
 .cookie-consent-actions{gap:9px}
 .cookie-consent-button{min-height:54px;padding:10px 8px;gap:7px;border-radius:14px;font-size:13px}
 .cookie-consent-button i{font-size:16px}
 .cookie-consent-link{margin-top:10px}
 .cookie-consent-settings-head h2{font-size:23px}
 .cookie-consent-category{padding:10px 11px;gap:9px}
 .cookie-consent-category-copy strong{font-size:12px}
 .cookie-consent-category-copy span{font-size:10px}
 .cookie-consent-settings-actions{display:grid;grid-template-columns:1fr 1fr}
 .cookie-consent-settings-actions .cookie-consent-button{min-height:48px;font-size:12px}
 .cookie-admin-grid,.cookie-admin-checks{grid-template-columns:1fr}
}
@media(max-width:390px){
 .cookie-consent-dialog{padding:18px 15px}
 .cookie-consent-art{height:116px}
 .cookie-consent-art svg,.cookie-consent-art img{max-height:115px}
 .cookie-consent-content h2{font-size:23px}
 .cookie-consent-actions{flex-direction:column}
 .cookie-consent-button{width:100%}
}

/* CREAMYU backup / restore progress dialog */
.modal.backup-progress-modal{
 width:min(620px,100%);
 max-height:min(92vh,900px);
 overflow:auto;
 padding:26px 30px 30px;
 border:1px solid rgba(226,205,235,.88);
 border-radius:32px;
 background:
  radial-gradient(ellipse at 8% 0%,rgba(232,210,255,.72),transparent 34%),
  radial-gradient(ellipse at 100% 100%,rgba(248,211,235,.72),transparent 32%),
  linear-gradient(135deg,#fffafd 0%,#faf5ff 50%,#fff7fc 100%);
 box-shadow:0 30px 100px rgba(76,49,92,.28),inset 0 1px 0 rgba(255,255,255,.95);
}
.backup-progress-inner{position:relative;text-align:center;padding:2px 4px 0}
.backup-progress-art{
 width:min(100%,330px);height:190px;margin:0 auto 4px;
 display:flex;align-items:center;justify-content:center;
}
.backup-progress-art svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 12px 20px rgba(139,104,178,.11))}
.backup-progress-eyebrow{
 display:inline-flex;align-items:center;gap:7px;padding:5px 11px;
 border:1px solid rgba(220,199,231,.7);border-radius:99px;
 background:rgba(255,255,255,.72);color:#a17ba9;
 font:700 10px/1.4 'Outfit','Prompt',sans-serif;letter-spacing:1.1px;
}
.backup-progress-dot{width:6px;height:6px;border-radius:50%;background:#bc83b4;box-shadow:0 0 0 4px rgba(188,131,180,.13)}
.backup-progress-title{margin:10px 0 5px;color:#382b48;font-size:clamp(23px,4.3vw,29px);font-weight:700;line-height:1.3;letter-spacing:-.45px}
.backup-progress-description{max-width:470px;margin:0 auto;color:#82768e;font-size:13px;line-height:1.8}
.backup-progress-stage{min-height:23px;margin-top:5px;color:#a18ca9;font-size:11px;font-weight:600}
.backup-progress-track{
 position:relative;height:20px;overflow:hidden;margin:20px 0 15px;
 border:1px solid rgba(218,204,232,.8);border-radius:99px;
 background:linear-gradient(90deg,#eee8f7,#e9e4f3);
 box-shadow:inset 0 2px 5px rgba(91,67,115,.08),0 4px 12px rgba(155,126,180,.07);
}
.backup-progress-fill{
 position:relative;height:100%;width:0%;overflow:hidden;border-radius:99px;
 background:linear-gradient(105deg,#d99ac0 0%,#bd8bd0 48%,#9275d5 100%);
 box-shadow:0 2px 10px rgba(158,112,194,.26);
 transition:width .32s ease;
}
.backup-progress-fill::after{
 content:"";position:absolute;inset:-30% -60%;
 background:repeating-linear-gradient(115deg,rgba(255,255,255,0) 0 18px,rgba(255,255,255,.24) 18px 30px,rgba(255,255,255,0) 30px 48px);
 animation:backupStripeFlow 1.5s linear infinite;
}
.backup-progress-percent{
 position:absolute;right:12px;top:50%;transform:translateY(-50%);
 z-index:1;color:#fff;font:700 14px/1 'Outfit','Prompt',sans-serif;
 text-shadow:0 1px 3px rgba(82,52,115,.2);
}
.backup-progress-status{
 display:flex;align-items:center;gap:12px;min-height:58px;
 padding:11px 15px;border:1px solid rgba(226,211,239,.76);
 border-radius:18px;text-align:left;
 background:linear-gradient(100deg,rgba(239,230,250,.9),rgba(251,237,248,.92));
 box-shadow:0 6px 18px rgba(135,104,161,.06);
}
.backup-progress-status-icon{
 width:38px;height:38px;flex:0 0 38px;display:grid;place-items:center;
 border-radius:13px;color:#9876be;background:rgba(255,255,255,.72);
 border:1px solid rgba(220,207,235,.7);font-size:17px;
}
.backup-progress-status-copy{min-width:0;flex:1}
.backup-progress-status-label{color:#51445e;font-size:13px;font-weight:600;line-height:1.5}
.backup-progress-status-detail{margin-top:1px;color:#95879f;font-size:10px;line-height:1.5;overflow-wrap:anywhere}
.backup-progress-spinner{
 width:24px;height:24px;flex:0 0 24px;border:3px solid rgba(151,121,185,.2);
 border-top-color:#9877c1;border-right-color:#c18eb8;border-radius:50%;
 animation:backupSpinner .85s linear infinite;
}
.backup-progress-complete{
 width:28px;height:28px;flex:0 0 28px;border-radius:50%;display:grid;place-items:center;
 background:#e6f6ec;color:#4c9a6a;font-size:14px;
}
.backup-progress-error{margin-top:12px;padding:11px 13px;border-radius:13px;background:#fff0f2;color:#ad586c;font-size:11px;text-align:left;overflow-wrap:anywhere}
.backup-progress-footer{margin-top:16px;display:flex;justify-content:center}
.backup-progress-footer .btn{min-width:140px}
@keyframes backupSpinner{to{transform:rotate(360deg)}}
@keyframes backupStripeFlow{to{transform:translateX(48px)}}
@media(max-width:600px){
 .modal.backup-progress-modal{width:min(100%,560px);max-height:90vh;padding:22px 17px 21px;border-radius:27px}
 .backup-progress-art{height:156px;width:min(100%,280px);margin-bottom:2px}
 .backup-progress-title{font-size:23px;padding:0 22px}
 .backup-progress-description{font-size:12px;line-height:1.75}
 .backup-progress-track{height:18px;margin:17px 0 13px}
 .backup-progress-status{padding:10px 11px;border-radius:15px;gap:9px}
 .backup-progress-status-label{font-size:12px}
}


.admin-chat-inbox-list{background:#fff;border:1px solid #f0e7f1;border-radius:20px;overflow:hidden;box-shadow:var(--shadow)}
.admin-chat-row{width:100%;display:flex;align-items:center;gap:13px;padding:14px 16px;border:0;border-bottom:1px solid #f2edf3;background:#fff;color:inherit;text-align:left;cursor:pointer;transition:background .16s ease}
.admin-chat-row:last-child{border-bottom:0}.admin-chat-row:hover,.admin-chat-row:focus-visible{background:#fff8fc;outline:none}
.admin-chat-avatar{position:relative;display:grid;place-items:center;flex:0 0 52px;width:52px;height:52px;border-radius:50%;overflow:hidden;background:linear-gradient(145deg,#f4d8e8,#e8ddfa);color:#a27caa;font-size:19px}
.admin-chat-avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.admin-chat-row-body{display:block;flex:1;min-width:0}
.admin-chat-row-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:5px}
.admin-chat-row-heading strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#302938;font-size:14px;font-weight:650}
.admin-chat-row-heading time{flex:0 0 auto;color:#a49aa8;font-size:10px;white-space:nowrap}
.admin-chat-row-preview{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#918895;font-size:12px;line-height:1.55}
.admin-chat-row-status{display:block;margin-top:3px;color:#b0a6b3;font-size:10px}
.admin-chat-row.unread .admin-chat-row-heading strong{font-weight:800;color:#211c25}
.admin-chat-row.unread .admin-chat-row-preview{color:#625866;font-weight:600}
.admin-chat-row-indicator{display:flex;align-items:center;justify-content:center;flex:0 0 14px;width:14px}
.admin-chat-unread-dot{display:block;width:9px;height:9px;border-radius:50%;background:#2998ff;box-shadow:0 0 0 3px rgba(41,152,255,.12)}
@media(max-width:600px){.admin-chat-row{gap:11px;padding:13px 12px}.admin-chat-avatar{flex-basis:48px;width:48px;height:48px}.admin-chat-row-heading strong{font-size:13px}.admin-chat-row-heading time{font-size:9px}.admin-chat-row-preview{font-size:11px}}
.package-cover-preview{width:46px;height:46px;border-radius:12px;overflow:hidden;background:#f8eff8;display:grid;place-items:center;flex:0 0 46px;color:#b18db5}
.package-option-card{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:12px!important;width:100%;margin:7px 0!important;padding:12px!important;text-align:left!important;white-space:normal!important}
.package-option-main{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-width:0}
.package-option-identity{display:flex;align-items:center;gap:11px;min-width:0;flex:1;text-align:left}
.package-option-icon{display:grid;place-items:center;flex:0 0 46px;width:46px;height:46px;border-radius:12px;background:#f8eff8;color:#b18db5;font-size:17px}
.package-option-copy{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;color:#413849;font-weight:600}
.package-option-copy small{display:block;margin-top:3px;color:#8b8290;font-size:12px;font-weight:400;white-space:normal}
.package-option-price{flex:0 0 auto;text-align:right;white-space:nowrap}
.package-option-price del{display:block;color:#a99;font-size:11px}
.package-option-icon img{display:block;object-fit:contain;max-width:100%;max-height:100%;border-radius:9px}.package-option-icon i{line-height:1}
@media(max-width:600px){.package-option-card{padding:11px!important;gap:10px!important}.package-option-copy{font-size:13px}.package-option-copy small{font-size:11px}.package-option-price{font-size:13px}}

/* CREAMYU New Year Lucky Wheel */
.wheel-promo-section{padding:0 0 24px;background:transparent}
.wheel-promo-card{position:relative;display:flex;align-items:center;gap:18px;overflow:hidden;padding:18px 22px;border:1px solid #f1d9e9;border-radius:22px;background:linear-gradient(115deg,#fff3fa 0%,#f4edff 56%,#fff7e8 100%);box-shadow:0 14px 38px rgba(161,105,155,.12)}
.wheel-promo-art{position:relative;display:grid;place-items:center;flex:0 0 66px;width:66px;height:66px;border:2px solid #f4d18b;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff9df,#e6a7d1 55%,#9f79cb);box-shadow:0 5px 17px #b279b833,inset 0 0 0 5px #fff7}
.wheel-promo-art>i{font-size:27px;color:#fff9e7;text-shadow:0 3px 8px #79518c88}
.wheel-promo-spark{position:absolute;right:-3px;top:-8px;color:#d6a247;font-size:22px}.wheel-promo-spark.second{right:auto;left:-6px;top:auto;bottom:-9px}
.wheel-promo-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}
.wheel-promo-eyebrow{color:#ad719e;font-size:10px;font-weight:800;letter-spacing:1.2px}
.wheel-promo-copy strong{color:#50375b;font-size:17px}.wheel-promo-copy small{color:#8d7790;font-size:12px}
.wheel-page{padding:24px 0 48px;background:radial-gradient(circle at 50% 0%,#fff0f8 0%,#fbf8ff 42%,#fff 100%)}
.wheel-hero{position:relative;overflow:hidden;margin:0 auto 20px;padding:26px 18px 24px;border:1px solid #f1d8ea;border-radius:28px;background:radial-gradient(circle at 50% 35%,#fffaf1 0%,#fff3fa 42%,#eee7ff 100%);box-shadow:0 18px 55px rgba(157,105,163,.14);text-align:center}
.wheel-hero:before,.wheel-hero:after{content:"✦";position:absolute;color:#d7ad61;font-size:28px;opacity:.7}.wheel-hero:before{left:8%;top:9%}.wheel-hero:after{right:8%;top:17%;font-size:20px}
.wheel-kicker{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border:1px solid #efd5e7;border-radius:99px;background:#fff9fd;color:#a96f9d;font-size:10px;font-weight:800;letter-spacing:1.3px}
.wheel-title{margin:12px 0 5px;color:#563b68;font-size:clamp(25px,5vw,36px);font-weight:900;letter-spacing:.2px;text-shadow:0 2px 0 #fff}
.wheel-subtitle{margin:0 auto 17px;max-width:520px;color:#88768d;font-size:13px;line-height:1.7}
.wheel-date-pill{display:inline-flex;gap:7px;align-items:center;margin-bottom:18px;padding:7px 13px;border-radius:99px;background:#fff;color:#a67a9c;font-size:11px;box-shadow:0 4px 14px #b989b51b}
.wheel-stage{position:relative;width:min(84vw,390px);aspect-ratio:1;margin:0 auto 18px;padding:12px;border-radius:50%;background:linear-gradient(135deg,#fff0b9,#d9a54b 25%,#fff6cd 48%,#be8538 74%,#fff1b5);box-shadow:0 14px 35px rgba(115,74,105,.2),inset 0 0 0 2px #fff8e3}
.wheel-stage:before{content:"";position:absolute;inset:7px;border:2px solid #fff5d7;border-radius:50%;pointer-events:none;z-index:2}
.wheel-canvas{display:block;width:100%;height:100%;border-radius:50%;transform:rotate(0deg);transition:transform 6.4s cubic-bezier(.12,.72,.08,1);filter:drop-shadow(0 7px 12px rgba(84,54,93,.2))}
.wheel-pointer{position:absolute;z-index:5;top:-7px;left:50%;width:42px;height:58px;transform:translateX(-50%);filter:drop-shadow(0 4px 4px #74507855)}
.wheel-pointer:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#fff4bd,#d59a3f 62%,#9a682d);clip-path:polygon(50% 100%,5% 5%,95% 5%);border:1px solid #fff8dd}
.wheel-hub{position:absolute;z-index:4;left:50%;top:50%;display:grid;place-items:center;width:78px;height:78px;transform:translate(-50%,-50%);border:5px solid #ffedb6;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff,#f8d6ec 55%,#b68bd0);box-shadow:0 5px 14px #65427855,inset 0 0 0 2px #fff}
.wheel-hub strong{color:#7a4f88;font-size:15px;font-weight:900;letter-spacing:1px}.wheel-hub small{color:#a16c9b;font-size:8px;font-weight:800;letter-spacing:1px}
.wheel-spin-button{min-width:min(78vw,280px);padding:14px 24px!important;border:0!important;border-radius:99px!important;background:linear-gradient(100deg,#d17eaf,#a77bd4 52%,#d6a35c)!important;color:white!important;font-size:16px!important;font-weight:900!important;letter-spacing:.5px;box-shadow:0 9px 22px #a879b444,inset 0 1px 0 #ffffff99}
.wheel-spin-button:disabled{opacity:.48;filter:grayscale(.3);box-shadow:none}
.wheel-spin-note{min-height:22px;margin:10px 0 0;color:#8e7c94;font-size:11px}
.wheel-rights{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin:14px auto 0}
.wheel-right-pill{display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid #ecddea;border-radius:99px;background:#fff;color:#755d7a;font-size:11px;font-weight:700}
.wheel-content-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.wheel-panel{padding:18px;border:1px solid #eee4ef;border-radius:22px;background:#fff;box-shadow:0 8px 24px rgba(118,83,126,.07)}
.wheel-panel h3{margin:0 0 12px;color:#57435f;font-size:16px}
.wheel-prize-list{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wheel-prize-item{display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid #f1e9f1;border-radius:13px;background:#fffafd;color:#695a70;font-size:12px}
.wheel-prize-swatch{width:13px;height:13px;flex:0 0 13px;border-radius:50%;box-shadow:0 0 0 3px #f7eff7}
.wheel-coupon-card{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;margin:8px 0;border:1px dashed #e3c7dc;border-radius:14px;background:linear-gradient(100deg,#fff8fc,#fffdf7)}
.wheel-coupon-card strong{display:block;color:#6d4f79;font-size:14px;letter-spacing:.5px}.wheel-coupon-card small{display:block;margin-top:4px;color:#9a8ba0;font-size:10px}
.wheel-coupon-amount{color:#b16d9a;font-size:16px;font-weight:900;white-space:nowrap}
.wheel-history-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #f2edf3;font-size:12px}.wheel-history-row:last-child{border-bottom:0}
.wheel-result-prize{margin:14px 0;padding:19px;border:1px solid #f2d8e8;border-radius:18px;background:linear-gradient(120deg,#fff4fa,#faf1ff);text-align:center}
.wheel-result-prize strong{display:block;color:#a75d94;font-size:30px;font-weight:900}.wheel-result-prize small{color:#907e94}
.wheel-result-coupon{margin:12px 0;padding:12px;border:1px dashed #d6b0cf;border-radius:14px;background:#fff;color:#714c7b;font-size:17px;font-weight:900;letter-spacing:1.3px;text-align:center}
.wheel-admin-card{padding:16px;margin:12px 0;border:1px solid #eee5ef;border-radius:18px;background:#fff}
.wheel-admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.wheel-admin-stat{padding:12px;border:1px solid #eee5ef;border-radius:14px;background:linear-gradient(145deg,#fff,#fff7fc)}
.wheel-admin-stat small{display:block;color:#95889a;font-size:10px}.wheel-admin-stat strong{display:block;margin-top:4px;color:#6e5578;font-size:20px}
.wheel-prize-color{display:inline-block;width:15px;height:15px;border-radius:50%;vertical-align:middle;margin-right:6px;border:1px solid #0001}
.wheel-weight-total{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;margin:10px 0;border-radius:12px;background:#f8f2fa;color:#7b6481;font-size:12px}
@media(max-width:700px){.wheel-content-grid{grid-template-columns:1fr}.wheel-promo-card{gap:12px;padding:14px}.wheel-promo-art{flex-basis:52px;width:52px;height:52px}.wheel-promo-copy strong{font-size:14px}.wheel-promo-copy small{font-size:10px}.wheel-promo-card>.btn{padding:9px 11px;font-size:11px}.wheel-hero{padding:22px 12px 20px;border-radius:23px}.wheel-stage{width:min(84vw,350px);padding:10px}.wheel-hub{width:66px;height:66px}.wheel-hub strong{font-size:13px}.wheel-admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.wheel-prize-list{grid-template-columns:1fr 1fr}}

/* CREAMYU New Year Lucky Wheel */
.wheel-promo-section{padding:0 0 24px;background:transparent}
.wheel-promo-card{position:relative;display:flex;align-items:center;gap:18px;overflow:hidden;padding:18px 22px;border:1px solid #f1d9e9;border-radius:22px;background:linear-gradient(115deg,#fff3fa 0%,#f4edff 56%,#fff7e8 100%);box-shadow:0 14px 38px rgba(161,105,155,.12)}
.wheel-promo-art{position:relative;display:grid;place-items:center;flex:0 0 66px;width:66px;height:66px;border:2px solid #f4d18b;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff9df,#e6a7d1 55%,#9f79cb);box-shadow:0 5px 17px #b279b833,inset 0 0 0 5px #fff7}
.wheel-promo-art>i{font-size:27px;color:#fff9e7;text-shadow:0 3px 8px #79518c88}
.wheel-promo-spark{position:absolute;right:-3px;top:-8px;color:#d6a247;font-size:22px}.wheel-promo-spark.second{right:auto;left:-6px;top:auto;bottom:-9px}
.wheel-promo-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}
.wheel-promo-eyebrow{color:#ad719e;font-size:10px;font-weight:800;letter-spacing:1.2px}
.wheel-promo-copy strong{color:#50375b;font-size:17px}.wheel-promo-copy small{color:#8d7790;font-size:12px}
.wheel-page{padding:24px 0 48px;background:radial-gradient(circle at 50% 0%,#fff0f8 0%,#fbf8ff 42%,#fff 100%)}
.wheel-hero{position:relative;overflow:hidden;margin:0 auto 20px;padding:26px 18px 24px;border:1px solid #f1d8ea;border-radius:28px;background:radial-gradient(circle at 50% 35%,#fffaf1 0%,#fff3fa 42%,#eee7ff 100%);box-shadow:0 18px 55px rgba(157,105,163,.14);text-align:center}
.wheel-hero:before,.wheel-hero:after{content:"✦";position:absolute;color:#d7ad61;font-size:28px;opacity:.7}.wheel-hero:before{left:8%;top:9%}.wheel-hero:after{right:8%;top:17%;font-size:20px}
.wheel-kicker{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border:1px solid #efd5e7;border-radius:99px;background:#fff9fd;color:#a96f9d;font-size:10px;font-weight:800;letter-spacing:1.3px}
.wheel-title{margin:12px 0 5px;color:#563b68;font-size:clamp(25px,5vw,36px);font-weight:900;letter-spacing:.2px;text-shadow:0 2px 0 #fff}
.wheel-subtitle{margin:0 auto 17px;max-width:520px;color:#88768d;font-size:13px;line-height:1.7}
.wheel-date-pill{display:inline-flex;gap:7px;align-items:center;margin-bottom:18px;padding:7px 13px;border-radius:99px;background:#fff;color:#a67a9c;font-size:11px;box-shadow:0 4px 14px #b989b51b}
.wheel-stage{position:relative;width:min(84vw,390px);aspect-ratio:1;margin:0 auto 18px;padding:12px;border-radius:50%;background:linear-gradient(135deg,#fff0b9,#d9a54b 25%,#fff6cd 48%,#be8538 74%,#fff1b5);box-shadow:0 14px 35px rgba(115,74,105,.2),inset 0 0 0 2px #fff8e3}
.wheel-stage:before{content:"";position:absolute;inset:7px;border:2px solid #fff5d7;border-radius:50%;pointer-events:none;z-index:2}
.wheel-canvas{display:block;width:100%;height:100%;border-radius:50%;transform:rotate(0deg);transition:transform 6.4s cubic-bezier(.12,.72,.08,1);filter:drop-shadow(0 7px 12px rgba(84,54,93,.2))}
.wheel-pointer{position:absolute;z-index:5;top:-7px;left:50%;width:42px;height:58px;transform:translateX(-50%);filter:drop-shadow(0 4px 4px #74507855)}
.wheel-pointer:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#fff4bd,#d59a3f 62%,#9a682d);clip-path:polygon(50% 100%,5% 5%,95% 5%);border:1px solid #fff8dd}
.wheel-hub{position:absolute;z-index:4;left:50%;top:50%;display:grid;place-items:center;width:78px;height:78px;transform:translate(-50%,-50%);border:5px solid #ffedb6;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff,#f8d6ec 55%,#b68bd0);box-shadow:0 5px 14px #65427855,inset 0 0 0 2px #fff}
.wheel-hub strong{color:#7a4f88;font-size:15px;font-weight:900;letter-spacing:1px}.wheel-hub small{color:#a16c9b;font-size:8px;font-weight:800;letter-spacing:1px}
.wheel-spin-button{min-width:min(78vw,280px);padding:14px 24px!important;border:0!important;border-radius:99px!important;background:linear-gradient(100deg,#d17eaf,#a77bd4 52%,#d6a35c)!important;color:white!important;font-size:16px!important;font-weight:900!important;letter-spacing:.5px;box-shadow:0 9px 22px #a879b444,inset 0 1px 0 #ffffff99}
.wheel-spin-button:disabled{opacity:.48;filter:grayscale(.3);box-shadow:none}
.wheel-spin-note{min-height:22px;margin:10px 0 0;color:#8e7c94;font-size:11px}
.wheel-rights{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin:14px auto 0}
.wheel-right-pill{display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid #ecddea;border-radius:99px;background:#fff;color:#755d7a;font-size:11px;font-weight:700}
.wheel-content-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.wheel-panel{padding:18px;border:1px solid #eee4ef;border-radius:22px;background:#fff;box-shadow:0 8px 24px rgba(118,83,126,.07)}
.wheel-panel h3{margin:0 0 12px;color:#57435f;font-size:16px}
.wheel-prize-list{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wheel-prize-item{display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid #f1e9f1;border-radius:13px;background:#fffafd;color:#695a70;font-size:12px}
.wheel-prize-swatch{width:13px;height:13px;flex:0 0 13px;border-radius:50%;box-shadow:0 0 0 3px #f7eff7}
.wheel-coupon-card{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;margin:8px 0;border:1px dashed #e3c7dc;border-radius:14px;background:linear-gradient(100deg,#fff8fc,#fffdf7)}
.wheel-coupon-card strong{display:block;color:#6d4f79;font-size:14px;letter-spacing:.5px}.wheel-coupon-card small{display:block;margin-top:4px;color:#9a8ba0;font-size:10px}
.wheel-coupon-amount{color:#b16d9a;font-size:16px;font-weight:900;white-space:nowrap}
.wheel-history-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #f2edf3;font-size:12px}.wheel-history-row:last-child{border-bottom:0}
.wheel-result-prize{margin:14px 0;padding:19px;border:1px solid #f2d8e8;border-radius:18px;background:linear-gradient(120deg,#fff4fa,#faf1ff);text-align:center}
.wheel-result-prize strong{display:block;color:#a75d94;font-size:30px;font-weight:900}.wheel-result-prize small{color:#907e94}
.wheel-result-coupon{margin:12px 0;padding:12px;border:1px dashed #d6b0cf;border-radius:14px;background:#fff;color:#714c7b;font-size:17px;font-weight:900;letter-spacing:1.3px;text-align:center}
.wheel-admin-card{padding:16px;margin:12px 0;border:1px solid #eee5ef;border-radius:18px;background:#fff}
.wheel-admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.wheel-admin-stat{padding:12px;border:1px solid #eee5ef;border-radius:14px;background:linear-gradient(145deg,#fff,#fff7fc)}
.wheel-admin-stat small{display:block;color:#95889a;font-size:10px}.wheel-admin-stat strong{display:block;margin-top:4px;color:#6e5578;font-size:20px}
.wheel-prize-color{display:inline-block;width:15px;height:15px;border-radius:50%;vertical-align:middle;margin-right:6px;border:1px solid #0001}
.wheel-weight-total{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;margin:10px 0;border-radius:12px;background:#f8f2fa;color:#7b6481;font-size:12px}
@media(max-width:700px){.wheel-content-grid{grid-template-columns:1fr}.wheel-promo-card{gap:12px;padding:14px}.wheel-promo-art{flex-basis:52px;width:52px;height:52px}.wheel-promo-copy strong{font-size:14px}.wheel-promo-copy small{font-size:10px}.wheel-promo-card>.btn{padding:9px 11px;font-size:11px}.wheel-hero{padding:22px 12px 20px;border-radius:23px}.wheel-stage{width:min(84vw,350px);padding:10px}.wheel-hub{width:66px;height:66px}.wheel-hub strong{font-size:13px}.wheel-admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.wheel-prize-list{grid-template-columns:1fr 1fr}}

.order-price-summary{display:grid;gap:9px}
.order-price-summary>div{display:flex;align-items:center;justify-content:space-between;gap:10px}
.order-price-summary>div span{color:#776b7d;font-size:12px}
.order-price-summary>div strong{color:#5d4e66}
.order-price-summary .order-final-total{padding-top:9px;border-top:1px solid #eadde9}
.order-price-summary .order-final-total strong{color:#a65e95;font-size:18px}
.order-price-summary>small{color:#98899d;font-size:11px}
.order-discount-line{display:block;margin-top:4px;color:#af6f9d;font-size:10px}
.wheel-checkout-empty{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:10px 12px;margin:10px 0;border:1px dashed #ead7e7;border-radius:13px;background:#fff9fd;color:#937a91;font-size:11px}

.wheel-hub>div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.05;text-align:center;white-space:nowrap}
.wheel-hub strong,.wheel-hub small{display:block;line-height:1.05;white-space:nowrap}
.wheel-hub strong{font-size:15px;letter-spacing:1.1px}
.wheel-hub small{font-size:8px;letter-spacing:1.25px}
.wheel-prize-item>span:last-child{line-height:1.35;word-break:normal;overflow-wrap:anywhere}

@media(max-width:760px){
 #bottom-nav.bottom-nav{box-sizing:border-box;width:auto;min-height:76px;grid-template-columns:repeat(4,minmax(0,1fr));padding:7px 8px;gap:4px;isolation:isolate;overflow:hidden}
 #bottom-nav.bottom-nav>button{box-sizing:border-box;width:100%;min-width:0;min-height:58px;height:58px;margin:0;padding:5px 2px;gap:4px;white-space:nowrap;line-height:1.15;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
 #bottom-nav.bottom-nav>button i{display:block;flex:0 0 auto;font-size:18px;line-height:1}
 #bottom-nav.bottom-nav>button span{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;font-size:10px}
 #bottom-nav.bottom-nav>button:focus-visible{outline:2px solid #b77b9c;outline-offset:-2px}
}
/* CREAMYU customer support chat */
.chat-modal{width:min(900px,100%)!important;max-height:92vh!important;padding:20px!important;overflow:hidden!important}
.chat-shell{display:flex;flex-direction:column;min-height:0;height:min(75vh,720px);background:#fffafd;border:1px solid #f1e5ef;border-radius:20px;overflow:hidden}
.chat-header{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:12px 60px 12px 14px;border-bottom:1px solid #f0e7f1;background:linear-gradient(110deg,#fff6fa,#f7f2ff);overflow:hidden;white-space:nowrap}.chat-header>.chat-header-identity{display:flex;align-items:center;gap:10px;flex:1 1 0%;min-width:0;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none;-webkit-overflow-scrolling:touch}.chat-header-identity::-webkit-scrollbar{display:none}.chat-header>.chat-status-pill,.chat-header>.btn{flex:0 0 auto}
.chat-avatar{width:40px;height:40px;flex:0 0 40px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(145deg,#d99fbd,#a990d9);color:#fff;font-size:17px;box-shadow:0 5px 13px rgba(150,105,165,.17)}
.chat-header-info{min-width:max-content;flex:0 0 auto;white-space:nowrap}.chat-header-info strong{display:block;color:#382d41;font-size:14px;white-space:nowrap}.chat-header-info small{display:block;color:#9a8da0;font-size:10px;white-space:nowrap;overflow-wrap:normal;word-break:normal}
.chat-status-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border-radius:99px;background:#eaf8ef;color:#57936a;font-size:10px;font-weight:600;white-space:nowrap}.chat-status-pill.closed{background:#f2edf5;color:#887a90}.chat-status-dot{width:6px;height:6px;border-radius:50%;background:#69b783}.chat-status-pill.closed .chat-status-dot{background:#aaa0b1}
.chat-messages{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:11px;padding:16px 13px;background:radial-gradient(ellipse at 5% 0%,rgba(249,230,241,.35),transparent 35%),#fffafd;overscroll-behavior:contain}
.chat-system-event{align-self:center;max-width:92%;padding:6px 12px;border-radius:99px;background:#f4eff6;color:#9b8fa2;font-size:10px;text-align:center}
.chat-message-row{display:flex;flex-direction:column;align-items:flex-start;max-width:86%;gap:3px}.chat-message-row.own{align-self:flex-end;align-items:flex-end}
.chat-bubble{padding:10px 13px;border-radius:17px 17px 17px 5px;background:#fff;border:1px solid #efe6f0;color:#4c4355;box-shadow:0 4px 13px rgba(100,65,120,.045);font-size:13px;line-height:1.65;overflow-wrap:anywhere;white-space:pre-wrap}
.chat-message-row.own .chat-bubble{border:1px solid #ead8ee;background:linear-gradient(130deg,#fff0f7,#f4efff);border-radius:17px 17px 5px 17px}
.chat-message-meta{display:flex;align-items:center;gap:7px;color:#a69aa9;font-size:9px;padding:0 4px}.chat-message-read{color:#ad76a9;font-weight:600}
.chat-attachment-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:8px}
.chat-attachment-image{display:block;max-width:100%;max-height:220px;object-fit:cover;border-radius:12px;border:1px solid #eadfec}
.chat-attachment-file{display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid #ece2ee;background:rgba(255,255,255,.82);border-radius:12px;color:#7c6888;font-size:11px;overflow-wrap:anywhere}
.chat-order-card{margin-top:8px;padding:11px 12px;border:1px solid #e9ddee;border-radius:13px;background:rgba(255,255,255,.8);min-width:min(240px,100%)}
.chat-order-card strong{display:block;color:#55445f;font-size:12px}.chat-order-card small{display:block;color:#95889e;font-size:10px;margin-top:2px}.chat-order-card .chat-order-amount{color:#b27599;font-size:12px;font-weight:700;margin-top:7px}
.chat-typing-line{min-height:20px;padding:2px 17px;color:#a47da3;font-size:10px;background:#fffafd}
.chat-typing-dots{display:inline-flex;gap:3px;margin-left:5px;vertical-align:middle}.chat-typing-dots i{width:4px;height:4px;border-radius:50%;background:#b87daa;animation:chatDot 1s infinite ease-in-out}.chat-typing-dots i:nth-child(2){animation-delay:.16s}.chat-typing-dots i:nth-child(3){animation-delay:.32s}
@keyframes chatDot{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-4px);opacity:1}}
.chat-composer{padding:10px 12px 12px;border-top:1px solid #f0e7f1;background:#fff}
.chat-composer textarea{display:block;width:100%;min-height:52px;max-height:130px;resize:vertical;padding:10px 12px;border:1px solid #eadfeb;border-radius:14px;outline:0;color:#45394e;background:#fffafd;font:inherit;font-size:13px}
.chat-composer textarea:focus{border-color:#c899b7;box-shadow:0 0 0 3px rgba(185,119,148,.1)}
.chat-composer-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;flex-wrap:wrap}.chat-composer-actions .btn{font-size:11px}
.chat-file-input{display:none}.chat-file-label{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid #efe2ee;background:#fff5fb;border-radius:11px;color:#9b6e9c;font-size:11px;font-weight:600;cursor:pointer}
.chat-order-picker{display:flex;gap:7px;align-items:center;flex-wrap:wrap;padding:8px 12px;border-top:1px solid #f4edf4;background:#fffafd}.chat-order-picker select{min-width:0;flex:1;padding:8px 10px;border:1px solid #ebdfeb;border-radius:10px;background:#fff;color:#6c6075;font-size:11px}
.chat-empty{margin:auto;padding:30px 18px;text-align:center;color:#a59aa9;font-size:12px}
.chat-start-wrap{padding:17px;border-top:1px solid #f0e7f1;background:#fff;text-align:center}.chat-start-wrap .btn{width:100%;min-height:52px;border-radius:15px}
.chat-ended-note{padding:13px;text-align:center;color:#9d91a2;background:#f7f3f8;border-top:1px solid #f0e8f1;font-size:11px}
.chat-page{padding:24px 0 90px}.chat-page-layout{max-width:920px;margin:0 auto;border:1px solid #f0e7f1;border-radius:22px;background:#fff;overflow:hidden;box-shadow:var(--shadow)}
.chat-page-history{padding:10px 14px;border-bottom:1px solid #f0e7f1;display:flex;gap:7px;overflow:auto}
.chat-history-chip{flex:0 0 auto;border:1px solid #eadfeb;background:#fff;border-radius:99px;padding:7px 11px;color:#897a90;font-size:10px}.chat-history-chip.active{border-color:#e8cede;background:#fff1f8;color:#a56f93}
.chat-page .chat-shell{height:min(70vh,680px);border:0;border-radius:0}.chat-page .chat-header{padding:14px 16px}.chat-page .chat-composer{padding:12px 14px 15px}
.chat-unread-count{display:inline-grid;place-items:center;min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:#b97794;color:#fff;font-size:9px}
@media(max-width:600px){.chat-modal{width:100%!important;max-height:94vh!important;padding:10px!important;border-radius:20px!important}.chat-shell{height:78vh;border-radius:15px}.chat-header{padding:10px}.chat-messages{padding:12px 9px;gap:9px}.chat-message-row{max-width:91%}.chat-bubble{font-size:12px;padding:9px 11px}.chat-page{padding:14px 0 88px}.chat-page-layout{border-radius:17px}.chat-page .chat-shell{height:72vh}.chat-composer textarea{font-size:12px}}


/* Full-screen chat layout override */
#modal-root.chat-open{
 padding:0!important;
 align-items:stretch!important;
 justify-content:stretch!important;
 background:rgba(33,22,39,.54);
 backdrop-filter:blur(8px);
}
#modal-root.chat-open .modal.chat-modal{
 display:flex!important;
 flex-direction:column!important;
 width:100vw!important;
 max-width:none!important;
 height:100vh!important;
 height:100dvh!important;
 max-height:100vh!important;
 max-height:100dvh!important;
 min-height:0!important;
 margin:0!important;
 padding:0!important;
 overflow:hidden!important;
 border:0!important;
 border-radius:0!important;
 box-shadow:none!important;
}
#modal-root.chat-open .modal.chat-modal>.modal-close{
 z-index:8;
 position:fixed;
 top:calc(env(safe-area-inset-top,0px) + 10px);
 right:12px;
 display:grid;
 place-items:center;
 width:38px;
 height:38px;
 border:1px solid rgba(231,218,233,.9);
 border-radius:13px;
 background:rgba(255,255,255,.93);
 box-shadow:0 4px 15px rgba(70,45,80,.1);
}
#modal-root.chat-open #modal-content{
 display:flex!important;
 flex:1 1 auto!important;
 flex-direction:column!important;
 width:100%!important;
 height:100%!important;
 min-height:0!important;
 overflow:hidden!important;
}
#modal-root.chat-open .chat-header{
 flex:0 0 auto;
 min-height:68px;
 padding:calc(env(safe-area-inset-top,0px) + 12px) 60px 12px 14px;
}
#modal-root.chat-open .chat-header-info{min-width:max-content;flex:0 0 auto;white-space:nowrap}
#modal-root.chat-open .chat-header-info small{white-space:nowrap;overflow-wrap:normal;word-break:normal}
#modal-root.chat-open #modal-content>.help{
 flex:0 0 auto;
 padding:9px 14px!important;
 line-height:1.5;
}
#modal-root.chat-open .chat-shell{
 flex:1 1 auto!important;
 height:auto!important;
 max-height:none!important;
 min-height:0!important;
 width:100%!important;
 border:0!important;
 border-radius:0!important;
 overflow:hidden!important;
}
#modal-root.chat-open .chat-messages{
 flex:1 1 auto!important;
 min-height:0!important;
 overflow-y:auto!important;
 overscroll-behavior:contain;
 -webkit-overflow-scrolling:touch;
 padding-bottom:18px;
}
#modal-root.chat-open .chat-typing-line{flex:0 0 auto;min-height:22px}
#modal-root.chat-open .chat-order-picker{
 flex:0 0 auto;
 padding:9px 12px;
 padding-bottom:calc(9px + env(safe-area-inset-bottom,0px));
}
#modal-root.chat-open .chat-composer{
 flex:0 0 auto;
 padding:10px 12px;
 padding-bottom:calc(12px + env(safe-area-inset-bottom,0px));
 background:rgba(255,255,255,.98);
}
#modal-root.chat-open .chat-composer textarea{
 min-height:64px;
 max-height:22vh;
 font-size:14px;
}
#modal-root.chat-open .chat-composer-actions{
 gap:8px;
 align-items:center;
}
#modal-root.chat-open .chat-composer-actions .btn{min-height:40px}
#modal-root.chat-open .chat-file-input{
 display:block!important;
 position:absolute!important;
 width:1px!important;
 height:1px!important;
 padding:0!important;
 margin:-1px!important;
 overflow:hidden!important;
 clip:rect(0,0,0,0)!important;
 white-space:nowrap!important;
 border:0!important;
}
#modal-root.chat-open .chat-file-label{user-select:none;-webkit-tap-highlight-color:transparent}
#modal-root.chat-open .chat-start-wrap,
#modal-root.chat-open .chat-ended-note{
 flex:0 0 auto;
 padding-bottom:calc(14px + env(safe-area-inset-bottom,0px));
}
@media(min-width:700px){
 #modal-root.chat-open{padding:14px!important}
 #modal-root.chat-open .modal.chat-modal{
  width:min(1120px,100%)!important;
  height:calc(100dvh - 28px)!important;
  max-height:calc(100dvh - 28px)!important;
  border-radius:22px!important;
 }
 #modal-root.chat-open .chat-header{border-radius:22px 22px 0 0}
}
@media(max-width:480px){
 #modal-root.chat-open .chat-header{gap:5px;padding-left:8px;padding-right:52px}
 #modal-root.chat-open .chat-header-identity{gap:7px;min-width:0}
 #modal-root.chat-open .chat-avatar{width:32px;height:32px;flex-basis:32px;border-radius:11px}
 #modal-root.chat-open .chat-status-pill{display:none}
 #modal-root.chat-open .chat-header .btn{padding:6px 7px;font-size:10px;white-space:nowrap}
 #modal-root.chat-open .chat-composer-actions{align-items:stretch}
 #modal-root.chat-open .chat-composer-actions>div{flex:1 1 100%;display:flex;align-items:center;gap:6px}
 #modal-root.chat-open .chat-composer-actions>.btn{width:100%}
}


/* Floating customer support widget */
.creamyu-contact-widget{position:fixed;right:14px;bottom:calc(104px + env(safe-area-inset-bottom,0px));z-index:1250;display:flex;flex-direction:column;align-items:flex-end;gap:10px;width:min(330px,calc(100vw - 28px));font-family:inherit;touch-action:pan-y}
.creamyu-contact-widget[style*="left"]{right:auto;bottom:auto}
.creamyu-contact-panel{position:absolute;right:0;bottom:calc(100% + 10px);width:100%;max-height:min(68dvh,520px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;border:1px solid rgba(236,220,237,.95);border-radius:22px;background:rgba(255,250,254,.97);box-shadow:0 18px 48px rgba(77,49,91,.17);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);transform-origin:bottom right;animation:creamyuContactIn .18s ease-out}
.creamyu-contact-panel[hidden]{display:none!important}
@keyframes creamyuContactIn{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
.creamyu-contact-head{display:flex;align-items:center;gap:10px;padding:14px 15px 8px;cursor:grab;touch-action:none;user-select:none}
.creamyu-contact-head:active{cursor:grabbing}
.creamyu-contact-head-icon{display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;border-radius:13px;background:linear-gradient(145deg,#d17da7,#a45bb5);color:white;box-shadow:0 5px 14px rgba(181,104,155,.18)}
.creamyu-contact-head strong{flex:1;color:#302538;font-size:14px}
.creamyu-contact-head button{display:grid;place-items:center;width:31px;height:31px;border:0;border-radius:10px;background:rgba(246,236,247,.9);color:#6c5c71;font-size:15px;cursor:pointer}
.creamyu-contact-subtitle{margin:0;padding:0 16px 11px 61px;color:#93859a;font-size:11px;line-height:1.5}
.creamyu-contact-options{padding:0 12px 12px}
.creamyu-contact-option{display:flex;align-items:center;gap:11px;width:100%;min-height:56px;padding:8px 10px;border:0;border-top:1px solid #f0e7f1;background:transparent;text-align:left;color:#473a4d;text-decoration:none;font:inherit;font-size:13px;cursor:pointer}
.creamyu-contact-option>span:nth-child(2){flex:1;font-weight:600}
.creamyu-contact-option>i:last-child{color:#9b8ca1;font-size:12px}
.creamyu-contact-option-icon{display:grid;place-items:center;width:37px;height:37px;flex:0 0 37px;border-radius:13px;color:#fff;font-size:19px}
.creamyu-contact-option-icon.line{background:#06c755}
.creamyu-contact-option-icon.web{background:linear-gradient(145deg,#bd79a5,#8c69c9)}
.creamyu-contact-option:active{background:#fff2f8}
.creamyu-contact-widget[hidden]{display:none!important}
.creamyu-contact-launcher-wrap{position:relative;display:inline-flex;align-items:center;max-width:100%}
.creamyu-contact-launcher{display:flex;align-items:center;justify-content:center;gap:9px;min-width:190px;min-height:49px;padding:0 20px;border:0;border-radius:99px;background:linear-gradient(105deg,#cf7099,#a34ab4);color:#fff;box-shadow:0 8px 24px rgba(170,83,145,.26);font:inherit;font-size:13px;font-weight:700;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.creamyu-contact-launcher:active{cursor:grabbing}
.creamyu-contact-launcher i:first-child{font-size:17px}
.creamyu-contact-launcher i:last-child{margin-left:4px;font-size:11px;opacity:.9}
.creamyu-contact-launcher-close{position:absolute;top:-8px;right:-7px;z-index:3;display:grid;place-items:center;width:25px;height:25px;padding:0;border:2px solid #fff;border-radius:50%;background:#fff;color:#a34ab4;box-shadow:0 3px 12px rgba(77,49,91,.24);font-size:12px;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent}
.creamyu-contact-launcher-close:hover{background:#fff2fa;color:#cf579e;transform:scale(1.06)}
.creamyu-contact-launcher-close:focus-visible{outline:2px solid #a34ab4;outline-offset:3px}
.creamyu-contact-picker{display:flex;flex-direction:column;gap:7px;max-height:270px;overflow:auto;padding:0 13px 10px;overscroll-behavior:contain}
.creamyu-contact-order{display:flex;align-items:center;gap:9px;padding:10px;border:1px solid #eee4ef;border-radius:13px;background:#fff;color:#5b4d60;cursor:pointer}
.creamyu-contact-order input{accent-color:#b46b9b}
.creamyu-contact-order span{display:flex;flex:1;flex-direction:column;min-width:0}
.creamyu-contact-order strong{font-size:11px}
.creamyu-contact-order small{overflow:hidden;color:#97899c;font-size:10px;text-overflow:ellipsis;white-space:nowrap}
.creamyu-contact-order b{color:#9a6592;font-size:10px;white-space:nowrap}
.creamyu-contact-picker-actions{display:flex;gap:8px;justify-content:flex-end;padding:10px 13px 13px;border-top:1px solid #f1e8f1;background:#fffafd}
.creamyu-contact-picker-actions .btn{min-width:92px}
.creamyu-contact-picker-actions .btn:disabled{opacity:.45;cursor:not-allowed}
.chat-profile-link{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;background:transparent;color:#41344a;font:inherit;font-size:14px;font-weight:700;text-align:left;white-space:nowrap;cursor:pointer}
.chat-profile-link i{margin-left:4px;color:#a78daa;font-size:10px}
@media(max-width:600px){
 .creamyu-contact-widget{right:12px;bottom:calc(98px + env(safe-area-inset-bottom,0px));width:min(310px,calc(100vw - 24px))}
 .creamyu-contact-launcher{min-width:176px;min-height:47px;font-size:12px}
 .creamyu-contact-panel{border-radius:20px}
}

.home-games-head{align-items:center}
.home-games-view-all{flex:0 0 auto;min-height:40px;padding:9px 13px;border-radius:13px;white-space:nowrap;font-size:12px}
.home-games-more{width:100%;max-width:460px;margin:19px auto 0}
.home-games-more-button{width:100%;min-height:68px;display:flex;align-items:center;gap:13px;padding:11px 15px;border:1px solid #f0ddea;border-radius:18px;background:linear-gradient(110deg,#fff6fb 0%,#f8f3ff 100%);color:#8d648d;text-align:left;box-shadow:0 7px 22px rgba(112,67,115,.055);transition:transform .18s,box-shadow .18s,border-color .18s}
.home-games-more-button:hover{transform:translateY(-2px);border-color:#e7c9df;box-shadow:0 11px 25px rgba(112,67,115,.09)}
.home-games-more-icon{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:14px;background:#f8e8f3;color:#a66b9d;font-size:18px}
.home-games-more-copy{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px;line-height:1.5}
.home-games-more-copy strong{font-size:14px;font-weight:700;color:#725373}
.home-games-more-copy small{font-size:11px;color:#9b8d9e}
.home-games-more-arrow{width:32px;height:32px;flex:0 0 32px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#a66b9d;border:1px solid #f0dfed;font-size:13px}
@media(max-width:600px){
 .home-games-head{align-items:center!important;gap:9px}
 .home-games-view-all{font-size:11px;padding:8px 9px;min-height:36px;gap:6px}
 .home-games-more{margin-top:14px}
 .home-games-more-button{min-height:62px;padding:10px 12px;gap:10px}
 .home-games-more-icon{width:38px;height:38px;flex-basis:38px}
 .home-games-more-copy strong{font-size:13px}
}
.install-guide-modal{width:min(570px,100%)!important;max-height:min(90dvh,850px)!important;padding:0!important;overflow:auto!important;border:1px solid #f0dfef!important;border-radius:26px!important;background:linear-gradient(145deg,#fff 0%,#fff8fc 62%,#f8f3ff 100%)!important}
.install-guide-modal .modal-close{z-index:3;top:13px;right:13px;background:rgba(255,255,255,.94);border:1px solid #f0e4f2;box-shadow:0 4px 15px rgba(90,60,110,.1)}
.install-guide{padding:26px 25px 22px}
.install-guide-heading{padding-right:38px}
.install-guide-heading h2{font-size:22px;line-height:1.35;margin:0 0 5px;color:#34283e}
.install-guide-heading p{font-size:12px;color:#8a7d91;margin:0}
.install-guide-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:5px;background:#f5edf6;border:1px solid #eee2f0;border-radius:15px;margin:19px 0 15px}
.install-guide-tab{border:0;border-radius:11px;background:transparent;color:#84778b;padding:10px 8px;font:inherit;font-size:13px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px}
.install-guide-tab.active{background:#fff;color:#a45696;box-shadow:0 4px 13px rgba(117,75,122,.09)}
.install-guide-tab i{font-size:16px}
.install-guide-panel{border:1px solid #f0e5f0;background:rgba(255,255,255,.86);border-radius:17px;padding:16px}
.install-guide-platform{display:flex;align-items:center;gap:8px;color:#a45c9a;font-size:12px;font-weight:700;margin-bottom:10px}
.install-guide-platform i{font-size:17px}
.install-guide-step{display:flex;align-items:flex-start;gap:12px;padding:11px 0;border-bottom:1px solid #f1eaf1}
.install-guide-step:last-child{border-bottom:0;padding-bottom:2px}
.install-guide-number{flex:0 0 32px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#edf2ff;color:#3262c9;font-family:'Outfit','Prompt',sans-serif;font-weight:700;font-size:15px}
.install-guide-step-copy{min-width:0;flex:1;color:#514657;font-size:13px;line-height:1.65;padding-top:2px}
.install-guide-step-copy strong{color:#3c3144;font-weight:600}
.install-guide-step-copy .fa-share-from-square,.install-guide-step-copy .fa-plus,.install-guide-step-copy .fa-ellipsis-vertical{color:#9465ba;margin:0 3px}
.install-guide-note{display:flex;align-items:flex-start;gap:9px;margin-top:13px;padding:11px 12px;border-radius:12px;background:#f7f3ff;color:#756987;font-size:11px;line-height:1.6}
.install-guide-note i{color:#8c6fc0;margin-top:2px}
.install-guide-install{display:flex;width:100%;justify-content:center;margin-top:14px;min-height:45px}
.install-guide-foot{font-size:11px;color:#988c9c;text-align:center;margin:13px 0 0}
@media(max-width:600px){
 .home-games-head{align-items:center!important;gap:9px}
 .home-games-view-all{font-size:11px;padding:8px 9px;min-height:36px;gap:6px}
 .install-guide{padding:24px 16px 19px}
 .install-guide-heading h2{font-size:20px}
 .install-guide-panel{padding:13px}
 .install-guide-step-copy{font-size:12px}
}

.package-icon-library{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin-top:10px}.package-icon-choice{min-width:0;min-height:66px;border:1px solid #eee2eb;border-radius:12px;background:#fff;color:#8d6b88;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:7px 3px;cursor:pointer}.package-icon-choice i{font-size:22px}.package-icon-choice span{font-size:9px;line-height:1.15;text-align:center;overflow-wrap:anywhere}.package-icon-choice.active{border:2px solid #b97794;background:#fff2f7;color:#a45d80}.package-icon-preview{width:112px;height:88px;display:grid;place-items:center;border:1px dashed #e2d4e5;border-radius:14px;background:#fff9fd;color:#b18db5;font-size:30px;overflow:hidden}.package-icon-preview img{width:100%;height:100%;object-fit:cover}.package-option-icon i{font-size:22px}@media(max-width:420px){.package-icon-library{grid-template-columns:repeat(5,minmax(0,1fr))}}

:root{--site-bg-color:#fff;--site-surface-color:#fff;--site-ink-color:#30283a;--site-accent-color:#b97794;--site-border-color:#f0e7f1}
html{background:var(--site-bg-color)}
body{background-color:var(--site-bg-color)!important;color:var(--site-ink-color)}
body[data-site-theme]:not([data-site-theme="default"]) .page-shell{background:transparent}
body[data-site-theme]:not([data-site-theme="default"]) .auth-card,
body[data-site-theme]:not([data-site-theme="default"]) .content-card,
body[data-site-theme]:not([data-site-theme="default"]) .panel-card,
body[data-site-theme]:not([data-site-theme="default"]) .stat,
body[data-site-theme]:not([data-site-theme="default"]) .game-card,
body[data-site-theme]:not([data-site-theme="default"]) .post-card,
body[data-site-theme]:not([data-site-theme="default"]) .public-review-card{background:var(--site-surface-color);border-color:var(--site-border-color)}
body[data-site-theme="midnight"] .auth-card,body[data-site-theme="midnight"] .content-card,body[data-site-theme="midnight"] .panel-card,body[data-site-theme="midnight"] .stat,body[data-site-theme="midnight"] .game-card,
body[data-site-theme="halloween"] .auth-card,body[data-site-theme="halloween"] .content-card,body[data-site-theme="halloween"] .panel-card,body[data-site-theme="halloween"] .stat,body[data-site-theme="halloween"] .game-card,
body[data-site-theme="galaxy"] .auth-card,body[data-site-theme="galaxy"] .content-card,body[data-site-theme="galaxy"] .panel-card,body[data-site-theme="galaxy"] .stat,body[data-site-theme="galaxy"] .game-card{color:var(--site-ink-color)}
.site-theme-effects{position:fixed;inset:0;z-index:40;overflow:hidden;pointer-events:none}
.site-theme-particle{position:absolute;top:-12vh;color:var(--site-accent-color);opacity:.72;animation:site-theme-fall linear infinite;filter:drop-shadow(0 2px 3px rgba(0,0,0,.08));user-select:none}
@keyframes site-theme-fall{0%{transform:translate3d(0,-12vh,0) rotate(0deg);opacity:0}10%{opacity:.72}90%{opacity:.72}100%{transform:translate3d(35px,115vh,0) rotate(360deg);opacity:0}}
body[data-site-theme="christmas"]{--site-accent-color:#b82e45}body[data-site-theme="christmas"] .site-theme-particle{color:#ffffff;text-shadow:0 0 7px rgba(125,170,140,.85)}
body[data-site-theme="halloween"]{--site-accent-color:#f18b36}
body[data-site-theme="newyear"]{--site-accent-color:#bd983f}
.site-theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0}
.site-theme-choice{display:grid;gap:5px;justify-items:start;text-align:left;border:1px solid var(--line);border-radius:13px;background:#fff;padding:8px;min-width:0;color:var(--ink)}
.site-theme-choice>span{display:block;width:100%;height:35px;border:1px solid;border-radius:8px;position:relative;overflow:hidden}
.site-theme-choice>span i{position:absolute;width:36%;height:100%;right:0;top:0;opacity:.95}
.site-theme-choice strong{font-size:11px}.site-theme-choice small{font-size:9px;color:var(--muted);line-height:1.3}
.site-theme-choice.active{border:2px solid #b97794;background:#fff6fa}
.site-color-presets{margin:10px 0 16px}.site-color-presets>div{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin:8px 0}
.site-color-presets button{width:100%;aspect-ratio:1;border:1px solid #d9d1d8;border-radius:50%;box-shadow:inset 0 0 0 2px #fff}
.site-color-presets small{display:block;color:var(--muted);font-size:11px}
.theme-image-sampler{width:100%;max-width:420px;min-height:60px;border:1px dashed var(--line);border-radius:14px;overflow:hidden;display:grid;place-items:center;background:#faf7f9}
.theme-image-sampler canvas{display:block;width:100%;height:auto;max-height:230px;object-fit:contain;cursor:crosshair;touch-action:pan-y}
.site-theme-live-preview{display:grid;gap:8px;border:1px solid var(--site-border-color);border-radius:16px;padding:16px;background:var(--site-bg-color);color:var(--site-ink-color);margin-top:14px}
.site-theme-live-preview button{justify-self:start;border:0;border-radius:20px;padding:7px 14px;color:#fff;background:var(--site-accent-color)}
@media(max-width:520px){.site-theme-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.site-color-presets>div{grid-template-columns:repeat(7,1fr);gap:6px}}

body[data-site-theme] .site-header,
body[data-site-theme] .footer,
body[data-site-theme] .bottom-nav{background-color:var(--site-surface-color);border-color:var(--site-border-color)}
body[data-site-theme] .auth-card,
body[data-site-theme] .content-card,
body[data-site-theme] .panel-card,
body[data-site-theme] .stat,
body[data-site-theme] .game-card,
body[data-site-theme] .post-card,
body[data-site-theme] .public-review-card,
body[data-site-theme] .notice-box{color:var(--site-ink-color)}
body[data-site-theme] .admin-side,
body[data-site-theme] .admin-main,
body[data-site-theme] .admin-section{background:transparent}

.banner-crop-stage{display:grid;place-items:center;width:100%;max-height:440px;overflow:auto;background:repeating-conic-gradient(#eee 0% 25%,#fff 0% 50%) 50%/18px 18px;border:1px solid var(--line);border-radius:12px;padding:10px}
#banner-crop-canvas{display:block;max-width:100%;max-height:420px;width:auto;height:auto;object-fit:contain;cursor:grab;touch-action:none;box-shadow:0 2px 12px rgba(0,0,0,.12)}
.banner-crop-tools{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px;margin-top:10px}
.banner-crop-tools input{grid-column:1/-1;width:100%}
.banner-live-preview{position:relative;overflow:hidden;border:1px solid #eadfe8;border-radius:14px;background:#f8edf5;display:flex;align-items:center;padding:4%;max-width:100%;margin-inline:auto}
.banner-live-copy{position:relative;z-index:1;display:grid;gap:4px;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.35);max-width:100%;overflow-wrap:anywhere}
.banner-live-copy strong{font-weight:700}.banner-live-copy span{font-size:.85em}
@media(max-width:520px){.banner-crop-stage{max-height:360px}#banner-crop-canvas{max-height:340px}}
</style>
</head>
<body>
<div class="top-strip"></div>
<header class="site-header"><div class="wrap nav">
<a class="brand" href="/" onclick="go('home');return false"><span class="brand-mark" id="site-brand-mark"><i class="fa-solid fa-gamepad"></i></span><span>CREAMYU</span></a>
<nav class="nav-links"><a href="#games" onclick="go('home');return false">รายการเกม</a><a href="#how" onclick="scrollToHow();return false">วิธีใช้บริการ</a><a href="#contact" onclick="scrollToContact();return false">ติดต่อเรา</a></nav>
<div class="nav-spacer"></div><div id="nav-account"><button class="btn btn-primary" onclick="go('signin')"><i class="fa-regular fa-user"></i> เข้าสู่ระบบ</button></div>
</div></header>
<nav id="bottom-nav" class="bottom-nav" aria-label="เมนูหลัก"><button type="button" data-page="home" onclick="go('home')"><i class="fa-solid fa-house"></i><span>หน้าแรก</span></button><button type="button" data-page="games" onclick="go('games')"><i class="fa-solid fa-store"></i><span>เกม</span></button><button type="button" data-page="orders" onclick="go('orders')"><i class="fa-solid fa-receipt"></i><span>ออเดอร์</span></button><button type="button" data-page="more" onclick="showMoreMenu()"><i class="fa-solid fa-ellipsis"></i><span>เพิ่มเติม</span></button></nav>
<main id="app"><div class="page-shell"><div class="wrap">กำลังโหลด...</div></div></main>
<footer class="footer"><div class="wrap footer-inner"><div><a class="brand" href="/" onclick="go('home');return false"><span class="brand-mark"><i class="fa-solid fa-gamepad"></i></span><span>CREAMYU</span></a><small>เติมเกมง่าย ๆ ในสไตล์ที่เป็นคุณ</small></div><div class="footer-links"><a href="#" onclick="openCookieSettings();return false">ตั้งค่าคุกกี้</a><a href="/terms" onclick="go('terms');return false">เงื่อนไขการให้บริการ</a><a href="/privacy" onclick="go('privacy');return false">นโยบายความเป็นส่วนตัว</a><a href="#" id="footer-contact-link" target="_blank" rel="noopener">ติดต่อแอดมิน</a><a href="/agent" onclick="go('agent');return false">สมัครตัวแทน</a></div><small>© <span id="year"></span> CREAMYU</small></div></footer>
<div id="modal-root" class="modal-backdrop" onclick="if(event.target===this)closeModal()"><div class="modal"><button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button><div id="modal-content"></div></div></div>
<div id="toast" class="toast"><div class="toast-icon"><i class="fa-solid fa-circle-info"></i></div><h3 id="toast-title">แจ้งเตือน</h3><p id="toast-message"></p><button class="btn btn-primary" onclick="hideToast()">ตกลง</button></div>
<script>
const state={user:null,games:[],selectedGame:null,selectedPackage:null,activeAdmin:'orders',pages:{},config:{},emailOtpChallengeId:null,emailOtpAddress:null,accountProviders:[],facebookSdkReady:false,facebookLoginState:null,facebookChallengePromise:null};
let activeOrderReviewPrompt=null,activeOrderReviewFacebookUrl='',orderReviewPromptPolling=null,orderReviewPromptChecking=false,orderReviewRating=0,orderReviewDismissedSession=new Set(),orderReviewDeepLinkId='';
let creamyuContactUrl='';
const app=document.getElementById('app');
const money=n=>(Number(n||0)/100).toLocaleString('th-TH',{minimumFractionDigits:2,maximumFractionDigits:2})+' บาท';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function api(path,opt={}){
 const headers={...(opt.headers||{})};
 if(opt.body&&!(opt.body instanceof FormData))headers['Content-Type']='application/json';
 const backupRequest=String(path||'').startsWith('/api/admin/backups');
 const requestTimeout=backupRequest?90000:(opt.body instanceof FormData?60000:10000);
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),requestTimeout);
 try{
  const res=await fetch(path,{...opt,headers,credentials:'same-origin',signal:controller.signal});
  let data={};try{data=await res.json()}catch{}
  if(!res.ok||data.success===false)throw new Error(data.message||'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
  return data;
 }catch(error){
  if(error?.name==='AbortError')throw new Error(backupRequest?'การสำรองหรือกู้คืนข้อมูลใช้เวลานานกว่ากำหนด กรุณาตรวจสอบสถานะในประวัติข้อมูลสำรองก่อนเริ่มใหม่':'เซิร์ฟเวอร์ตอบสนองช้าเกินไป กรุณาลองใหม่อีกครั้ง');
  throw error;
 }finally{clearTimeout(timeout)}
}
function notify(message,title='แจ้งเตือน'){document.getElementById('toast-title').textContent=title;document.getElementById('toast-message').textContent=message;document.getElementById('toast').classList.add('show')}
function hideToast(){document.getElementById('toast').classList.remove('show')}
function closeModal(){if(document.getElementById("modal-root")?.classList.contains("install-guide-open")){try{localStorage.setItem("creamyu_install_guide_dismissed_at",String(Date.now()))}catch{}}if(activeOrderReviewPrompt){const orderId=activeOrderReviewPrompt.order_id;orderReviewDismissedSession.add(orderId);activeOrderReviewPrompt=null;activeOrderReviewFacebookUrl='';orderReviewRating=0;const root=document.getElementById('modal-root'),modal=root.querySelector('.modal');root.classList.remove('show','chat-open','review-open','install-guide-open');if(modal)modal.classList.remove('chat-modal','review-success-modal','install-guide-modal');api('/api/reviews/prompts/'+encodeURIComponent(orderId)+'/dismiss',{method:'POST',body:'{}'}).catch(()=>{});return}if(typeof adminChatProfileOpen!=='undefined'&&adminChatProfileOpen){returnFromAdminChatProfile();return}if(typeof stopAdminChatPolling==='function')stopAdminChatPolling();const root=document.getElementById('modal-root');root.classList.remove('show','chat-open','review-open','install-guide-open');const modal=root.querySelector('.modal');if(modal)modal.classList.remove('chat-modal','review-success-modal','install-guide-modal')}
function showModal(html){const root=document.getElementById('modal-root'),modal=root.querySelector('.modal');root.classList.remove('chat-open','review-open','install-guide-open');if(modal)modal.classList.remove('chat-modal','review-success-modal','install-guide-modal');document.getElementById('modal-content').innerHTML=html;root.classList.add('show');if(typeof applyAdminPermissionControls==='function')applyAdminPermissionControls()}
function go(page,params={}){if(page!=='messages'&&typeof stopCustomerChatPolling==='function')stopCustomerChatPolling();if(page!=='admin'&&typeof stopAdminChatPolling==='function')stopAdminChatPolling();const paths={home:'/',games:'/games',wheel:'/wheel',signin:'/signin',signup:'/signup',terms:'/terms',privacy:'/privacy',orders:'/orders',admin:'/admin',account:'/account',wallet:'/wallet',agent:'/agent',announcements:'/announcements',notifications:'/notifications',messages:'/messages',reviews:'/reviews','reviews-all':'/reviews/all','ban-appeal':'/ban-appeal'};const target=page==='post'?'/post/'+encodeURIComponent(params.id||''):page==='messages'&&params.threadId?'/messages?thread='+encodeURIComponent(params.threadId):(paths[page]||'/');history.pushState({page,params},'',target);render(page,params);window.scrollTo({top:0,behavior:'smooth'})}
window.onpopstate=()=>{const p=location.pathname,postMatch=p.match(/^\/post\/([^/]+)\/?$/);if(p!=='/messages'&&typeof stopCustomerChatPolling==='function')stopCustomerChatPolling();if(p!=='/admin'&&typeof stopAdminChatPolling==='function')stopAdminChatPolling();render(postMatch?'post':p==='/wheel'?'wheel':p==='/games'?'games':p==='/signup'?'signup':p==='/signin'?'signin':p==='/terms'?'terms':p==='/privacy'?'privacy':p==='/orders'?'orders':p==='/admin'?'admin':p==='/account'?'account':p==='/wallet'?'wallet':p==='/agent'?'agent':p==='/announcements'?'announcements':p==='/notifications'?'notifications':p==='/reviews/all'?'reviews-all':p==='/reviews'?'reviews':p==='/messages'?'messages':p==='/ban-appeal'?'ban-appeal':'home',{threadId:new URLSearchParams(location.search).get('thread')||''})};
const COOKIE_CONSENT_CLIENT_DEFAULTS={
 enabled:true,version:1,title:'เราใช้คุกกี้ (Cookies)',
 description:'เพื่อประสบการณ์การใช้งานที่ดีขึ้น เช่น จดจำการเข้าสู่ระบบ วิเคราะห์การใช้งาน และปรับเนื้อหาให้เหมาะกับคุณ',
 info_text:'คุณสามารถตั้งค่าการใช้คุกกี้ได้ในภายหลัง',
 settings_title:'ตั้งค่าคุกกี้',settings_description:'เลือกประเภทคุกกี้ที่อนุญาตให้เว็บไซต์ใช้ได้ คุณสามารถเปลี่ยนการตั้งค่าได้ทุกเมื่อ',
 necessary_title:'คุกกี้ที่จำเป็น',necessary_description:'จำเป็นต่อการเข้าสู่ระบบ ความปลอดภัย และการทำงานพื้นฐานของเว็บไซต์ ไม่สามารถปิดได้',
 preferences_title:'คุกกี้เพื่อการตั้งค่า',preferences_description:'ช่วยจดจำภาษาและตัวเลือกที่คุณกำหนด เพื่อให้ใช้งานได้สะดวกขึ้น',
 analytics_title:'คุกกี้วิเคราะห์การใช้งาน',analytics_description:'ช่วยให้ร้านเข้าใจภาพรวมการใช้งานและปรับปรุงเว็บไซต์ โดยใช้ข้อมูลเชิงสถิติ',
 marketing_title:'คุกกี้การตลาด',marketing_description:'ใช้เพื่อวัดผลแคมเปญและแสดงเนื้อหาประชาสัมพันธ์ที่เกี่ยวข้อง',
 preferences_enabled:true,analytics_enabled:true,marketing_enabled:true,
 accept_label:'ยอมรับทั้งหมด',settings_label:'ตั้งค่าคุกกี้',save_label:'บันทึกการตั้งค่า',reject_label:'ปฏิเสธคุกกี้เสริม',
 show_close:true,show_reject:true,illustration_enabled:true,illustration_url:'',policy_url:'/privacy',
 panel_color:'#f7f4ff',accent_color:'#b995f2',title_color:'#35294f',text_color:'#635a73',
 primary_color:'#793bd8',overlay_color:'#211a36',overlay_opacity:62,panel_radius:32,dialog_width:1260
};
let cookieConsentSettings={...COOKIE_CONSENT_CLIENT_DEFAULTS},cookieConsentDraft={preferences:true,analytics:true,marketing:true},cookieConsentPreview=false;
function initCookieConsent(settings){
 cookieConsentSettings={...COOKIE_CONSENT_CLIENT_DEFAULTS,...(settings||{})};
 if(cookieConsentSettings.enabled===false)return;
 try{
  const saved=JSON.parse(localStorage.getItem('creamyu_cookie_consent')||'null');
  if(saved&&saved.accepted===true&&Number(saved.version)===Number(cookieConsentSettings.version)){window.CREAMYU_COOKIE_CONSENT=saved;return;}
 }catch{}
 renderCookieConsent(cookieConsentSettings,false,'intro');
}
function cookieIllustrationSvg(){
 return '<svg viewBox="0 0 440 360" role="img" aria-label="ภาพคุกกี้และโล่ป้องกัน" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cc-cookie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd58b"/><stop offset=".55" stop-color="#f4a64f"/><stop offset="1" stop-color="#d87935"/></linearGradient><linearGradient id="cc-shield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4b9ff"/><stop offset=".55" stop-color="#ad73e6"/><stop offset="1" stop-color="#7650c7"/></linearGradient><linearGradient id="cc-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eadbff"/></linearGradient><filter id="cc-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="10"/></filter></defs><ellipse cx="213" cy="314" rx="151" ry="24" fill="#7e5bb0" opacity=".16" filter="url(#cc-shadow)"/><circle cx="192" cy="176" r="135" fill="url(#cc-cookie)" stroke="#e38b43" stroke-width="5"/><path d="M281 52c-3 20 8 34 28 40 15 5 23 19 20 34-4 17 8 25 25 27-4 25-22 40-49 38-23-2-36-16-40-35-5-20-19-27-38-25-16 1-27-8-26-23 1-15 13-21 26-23 16-3 26-14 29-32 2-10 14-14 25-8z" fill="#f7f4ff"/><g fill="#8e4728" stroke="#c76c36" stroke-width="4"><ellipse cx="106" cy="125" rx="20" ry="16"/><ellipse cx="183" cy="76" rx="17" ry="14"/><ellipse cx="257" cy="119" rx="18" ry="15"/><ellipse cx="112" cy="220" rx="17" ry="15"/><ellipse cx="192" cy="233" rx="22" ry="17"/><ellipse cx="278" cy="220" rx="16" ry="13"/><ellipse cx="216" cy="151" rx="14" ry="12"/><ellipse cx="62" cy="179" rx="12" ry="10"/></g><g fill="#ffdca4" opacity=".7"><circle cx="78" cy="89" r="7"/><circle cx="145" cy="48" r="6"/><circle cx="296" cy="174" r="6"/><circle cx="154" cy="282" r="7"/><circle cx="51" cy="247" r="5"/><circle cx="229" cy="291" r="5"/></g><path d="M226 174c22-18 53-17 78 0l52 25v47c0 54-34 89-91 111-57-22-91-57-91-111v-47z" fill="url(#cc-rim)" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M265 198l70 30v35c0 40-24 67-70 87-46-20-70-47-70-87v-35z" fill="url(#cc-shield)" stroke="#c99bec" stroke-width="3"/><path d="M230 259l24 25 48-56" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M63 39l10 20 20 10-20 10-10 20-10-20-20-10 20-10z" fill="#fff" opacity=".9"/><path d="M354 92l8 15 15 8-15 8-8 15-8-15-15-8 15-8z" fill="#fff" opacity=".82"/></svg>';
}
function cookiePolicyLink(settings){
 const href=String(settings.policy_url||'/privacy');
 if(/^https:\/\//i.test(href))return '<a class="cookie-consent-link" href="'+esc(href)+'" target="_blank" rel="noopener">อ่านนโยบายความเป็นส่วนตัว <i class="fa-solid fa-arrow-up-right-from-square"></i></a>';
 if(href==='/privacy')return '<a class="cookie-consent-link" href="/privacy" onclick="go(&quot;privacy&quot;);return false">อ่านนโยบายความเป็นส่วนตัว <i class="fa-solid fa-arrow-right"></i></a>';
 return '<a class="cookie-consent-link" href="'+esc(href)+'">อ่านนโยบายความเป็นส่วนตัว <i class="fa-solid fa-arrow-right"></i></a>';
}
function renderCookieConsent(settings,preview=false,view='intro'){
 cookieConsentSettings={...COOKIE_CONSENT_CLIENT_DEFAULTS,...(settings||{})};
 cookieConsentPreview=!!preview;
 const overlay=document.getElementById('cookie-consent-overlay');if(overlay)overlay.remove();
 if(!preview&&cookieConsentSettings.enabled===false)return;
 const savedConsent=!preview&&view==='settings'?getCookieConsent():null;
 const savedCategories=savedConsent&&savedConsent.accepted===true&&Number(savedConsent.version)===Number(cookieConsentSettings.version)&&savedConsent.categories&&typeof savedConsent.categories==='object'?savedConsent.categories:null;
 cookieConsentDraft={
  preferences:cookieConsentSettings.preferences_enabled!==false&&(savedCategories?savedCategories.preferences===true:true),
  analytics:cookieConsentSettings.analytics_enabled!==false&&(savedCategories?savedCategories.analytics===true:true),
  marketing:cookieConsentSettings.marketing_enabled!==false&&(savedCategories?savedCategories.marketing===true:true)
 };
 const root=document.createElement('div');root.id='cookie-consent-overlay';root.className='cookie-consent-overlay';
 root.style.setProperty('--cookie-overlay-bg',heroHexToRgba(cookieConsentSettings.overlay_color||'#211a36',Math.max(.25,Math.min(.9,Number(cookieConsentSettings.overlay_opacity??62)/100))));
 root.style.setProperty('--cookie-panel-color',/^#[0-9a-f]{6}$/i.test(cookieConsentSettings.panel_color||'')?cookieConsentSettings.panel_color:'#f7f4ff');
 root.style.setProperty('--cookie-accent-color',/^#[0-9a-f]{6}$/i.test(cookieConsentSettings.accent_color||'')?cookieConsentSettings.accent_color:'#b995f2');
 root.style.setProperty('--cookie-title-color',/^#[0-9a-f]{6}$/i.test(cookieConsentSettings.title_color||'')?cookieConsentSettings.title_color:'#35294f');
 root.style.setProperty('--cookie-text-color',/^#[0-9a-f]{6}$/i.test(cookieConsentSettings.text_color||'')?cookieConsentSettings.text_color:'#635a73');
 root.style.setProperty('--cookie-primary-color',/^#[0-9a-f]{6}$/i.test(cookieConsentSettings.primary_color||'')?cookieConsentSettings.primary_color:'#793bd8');
 root.style.setProperty('--cookie-panel-radius',Math.max(16,Math.min(48,Number(cookieConsentSettings.panel_radius)||32))+'px');
 root.style.setProperty('--cookie-dialog-width',Math.max(760,Math.min(1440,Number(cookieConsentSettings.dialog_width)||1260))+'px');
 const artwork=cookieConsentSettings.illustration_enabled===false?'':(cookieConsentSettings.illustration_url?'<img src="'+esc(cookieConsentSettings.illustration_url)+'" alt="ภาพคุกกี้และโล่ป้องกัน">':cookieIllustrationSvg());
 const closeButton=cookieConsentSettings.show_close===false?'':'<button class="cookie-consent-close" type="button" aria-label="ปิดหน้าต่างคุกกี้" onclick="closeCookieConsent()"><i class="fa-solid fa-xmark"></i></button>';
 let content='';
 if(view==='settings'){
  const category=(key,title,description,checked)=>'<div class="cookie-consent-category"><div class="cookie-consent-category-copy"><strong>'+esc(title)+'</strong><span>'+esc(description)+'</span></div><label class="cookie-consent-switch"><input type="checkbox" '+(checked?'checked':'')+' onchange="updateCookieConsentDraft(\''+key+'\',this.checked)" aria-label="'+esc(title)+'"><span></span></label></div>';
  const optional=[cookieConsentSettings.preferences_enabled?category('preferences',cookieConsentSettings.preferences_title,cookieConsentSettings.preferences_description,cookieConsentDraft.preferences):'',
   cookieConsentSettings.analytics_enabled?category('analytics',cookieConsentSettings.analytics_title,cookieConsentSettings.analytics_description,cookieConsentDraft.analytics):'',
   cookieConsentSettings.marketing_enabled?category('marketing',cookieConsentSettings.marketing_title,cookieConsentSettings.marketing_description,cookieConsentDraft.marketing):''].join('');
  content='<div class="cookie-consent-settings-head"><h2>'+esc(cookieConsentSettings.settings_title)+'</h2><p>'+esc(cookieConsentSettings.settings_description)+'</p></div><div class="cookie-consent-category-list"><div class="cookie-consent-category"><div class="cookie-consent-category-copy"><strong>'+esc(cookieConsentSettings.necessary_title)+'</strong><span>'+esc(cookieConsentSettings.necessary_description)+'</span></div><span class="cookie-consent-required">จำเป็น · เปิดเสมอ</span></div>'+optional+'</div><div class="cookie-consent-settings-actions">'+(cookieConsentSettings.show_reject===false?'':'<button class="cookie-consent-button cookie-consent-button-secondary" type="button" onclick="rejectOptionalCookies()">'+esc(cookieConsentSettings.reject_label)+'</button>')+'<button class="cookie-consent-button cookie-consent-button-secondary" type="button" onclick="saveCookieConsentChoices()">'+esc(cookieConsentSettings.save_label)+'</button><button class="cookie-consent-button cookie-consent-button-primary" type="button" onclick="acceptAllCookies()"><i class="fa-solid fa-check"></i>'+esc(cookieConsentSettings.accept_label)+'</button></div>'+cookiePolicyLink(cookieConsentSettings);
 }else{
  content='<h2>'+esc(cookieConsentSettings.title)+'</h2><p class="cookie-consent-description">'+esc(cookieConsentSettings.description)+'</p><div class="cookie-consent-info"><i class="fa-solid fa-circle-info"></i><span>'+esc(cookieConsentSettings.info_text)+'</span></div><div class="cookie-consent-actions"><button class="cookie-consent-button cookie-consent-button-secondary" type="button" onclick="showCookieConsentSettings()"><i class="fa-solid fa-gear"></i>'+esc(cookieConsentSettings.settings_label)+'</button><button class="cookie-consent-button cookie-consent-button-primary" type="button" onclick="acceptAllCookies()"><i class="fa-solid fa-check"></i>'+esc(cookieConsentSettings.accept_label)+'</button></div>'+cookiePolicyLink(cookieConsentSettings);
 }
 root.innerHTML='<div class="cookie-consent-dialog" role="dialog" aria-modal="true" aria-labelledby="cookie-consent-heading">'+closeButton+'<div class="cookie-consent-art">'+artwork+'</div><div class="cookie-consent-content">'+content+'</div></div>';
 const heading=root.querySelector('h2');if(heading)heading.id='cookie-consent-heading';
 document.body.appendChild(root);
 const dialog=root.querySelector('.cookie-consent-dialog');if(dialog)dialog.style.setProperty('--cookie-button-radius','18px');
}
function closeCookieConsent(){
 document.getElementById('cookie-consent-overlay')?.remove();
 if(cookieConsentPreview)cookieConsentSettings={...COOKIE_CONSENT_CLIENT_DEFAULTS,...(state.config.cookie_consent||{})};
 cookieConsentPreview=false;
}
function showCookieConsentSettings(){renderCookieConsent(cookieConsentSettings,cookieConsentPreview,'settings');}
function updateCookieConsentDraft(category,value){if(['preferences','analytics','marketing'].includes(category))cookieConsentDraft[category]=!!value;}
function storeCookieConsent(categories){
 if(cookieConsentPreview){closeCookieConsent();return;}
 const consent={accepted:true,version:Number(cookieConsentSettings.version)||1,necessary:true,categories:{necessary:true,preferences:!!categories.preferences,analytics:!!categories.analytics,marketing:!!categories.marketing},saved_at:new Date().toISOString()};
 try{localStorage.setItem('creamyu_cookie_consent',JSON.stringify(consent));}catch{}
 window.CREAMYU_COOKIE_CONSENT=consent;
 window.dispatchEvent(new CustomEvent('creamyu-cookie-consent-changed',{detail:consent}));
 closeCookieConsent();
}
function acceptAllCookies(){storeCookieConsent({preferences:cookieConsentSettings.preferences_enabled!==false,analytics:cookieConsentSettings.analytics_enabled!==false,marketing:cookieConsentSettings.marketing_enabled!==false});}
function saveCookieConsentChoices(){storeCookieConsent({preferences:cookieConsentSettings.preferences_enabled!==false&&cookieConsentDraft.preferences,analytics:cookieConsentSettings.analytics_enabled!==false&&cookieConsentDraft.analytics,marketing:cookieConsentSettings.marketing_enabled!==false&&cookieConsentDraft.marketing});}
function rejectOptionalCookies(){storeCookieConsent({preferences:false,analytics:false,marketing:false});}
function openCookieSettings(){renderCookieConsent(cookieConsentSettings,false,'settings');}
function getCookieConsent(){try{return JSON.parse(localStorage.getItem('creamyu_cookie_consent')||'null')}catch{return null}}
function hasCookieConsent(category){if(category==='necessary')return true;const consent=window.CREAMYU_COOKIE_CONSENT||getCookieConsent();return !!(consent&&consent.accepted&&consent.categories&&consent.categories[category]===true)}
window.CREAMYU_HAS_COOKIE_CONSENT=hasCookieConsent;
function cookieAdminField(key,title,value,type='text',help=''){
 return '<div class="field"><label for="cookie-'+key+'">'+title+'</label><input id="cookie-'+key+'" type="'+type+'" value="'+esc(value??'')+'" '+(type==='url'?'maxlength="400"':'maxlength="700"')+'>'+ (help?'<span class="help">'+help+'</span>':'')+'</div>';
}
function cookieAdminColor(key,title,value){
 return '<div class="field"><label>'+title+'</label><div class="cookie-admin-color"><input id="cookie-'+key+'" type="color" value="'+esc(value)+'"><span class="help">'+esc(value)+'</span></div></div>';
}
function cookieAdminCheck(key,title,description,checked){
 return '<label class="cookie-admin-check"><input id="cookie-'+key+'" type="checkbox" '+(checked?'checked':'')+'><span><strong>'+title+'</strong><small>'+description+'</small></span></label>';
}
async function uploadCookieIllustration(input){
 const file=input.files?.[0];if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){input.value='';notify('รองรับ JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB');return;}
 try{const result=await uploadImageFile(file),hidden=document.getElementById('cookie-illustration_url'),preview=document.getElementById('cookie-illustration-preview');if(hidden)hidden.value=result.url;if(preview)preview.innerHTML='<img src="'+esc(result.url)+'" alt="ภาพคุกกี้">';notify('อัปโหลดภาพประกอบแล้ว กรุณากดบันทึกการตั้งค่า Cookies');}
 catch(error){input.value='';notify(error.message||'อัปโหลดภาพไม่สำเร็จ');}
}
function clearCookieIllustration(){const hidden=document.getElementById('cookie-illustration_url'),preview=document.getElementById('cookie-illustration-preview');if(hidden)hidden.value='';if(preview)preview.innerHTML='<span class="help">ใช้ภาพคุกกี้และโล่มาตรฐานของ CREAMYU</span>';}
function readCookieAdminForm(){
 const value=key=>document.getElementById('cookie-'+key)?.value??'';
 const checked=key=>!!document.getElementById('cookie-'+key)?.checked;
 return {
  enabled:checked('enabled'),title:value('title'),description:value('description'),info_text:value('info_text'),
  settings_title:value('settings_title'),settings_description:value('settings_description'),
  necessary_title:value('necessary_title'),necessary_description:value('necessary_description'),
  preferences_title:value('preferences_title'),preferences_description:value('preferences_description'),
  analytics_title:value('analytics_title'),analytics_description:value('analytics_description'),
  marketing_title:value('marketing_title'),marketing_description:value('marketing_description'),
  preferences_enabled:checked('preferences_enabled'),analytics_enabled:checked('analytics_enabled'),marketing_enabled:checked('marketing_enabled'),
  accept_label:value('accept_label'),settings_label:value('settings_label'),save_label:value('save_label'),reject_label:value('reject_label'),
  show_close:checked('show_close'),show_reject:checked('show_reject'),illustration_enabled:checked('illustration_enabled'),
  illustration_url:value('illustration_url'),policy_url:value('policy_url'),
  panel_color:value('panel_color'),accent_color:value('accent_color'),title_color:value('title_color'),text_color:value('text_color'),
  primary_color:value('primary_color'),overlay_color:value('overlay_color'),
  overlay_opacity:value('overlay_opacity'),panel_radius:value('panel_radius'),dialog_width:value('dialog_width')
 };
}
function previewCookieConsentFromAdmin(){renderCookieConsent(readCookieAdminForm(),true,'intro');}
async function loadAdminCookieSettings(){
 const box=document.getElementById('admin-cookie-settings-form');if(!box)return;
 try{
  const data=await api('/api/admin/cookie-settings'),v=data.settings||COOKIE_CONSENT_CLIENT_DEFAULTS,editable=canAdmin('website.settings.edit');
  box.innerHTML='<div class="cookie-admin-card"><div class="panel-head"><div><h3>Popup Cookies และการขอความยินยอม</h3><p class="help">จัดการข้อความ ประเภทคุกกี้ หน้าต่าง ปุ่ม และสีได้โดยไม่ต้องแก้โค้ด</p></div><span class="status '+(v.enabled?'ok':'pending')+'">'+(v.enabled?'เปิดใช้งาน':'ปิดใช้งาน')+'</span></div><form id="cookie-admin-form">'+
   '<div class="cookie-admin-card" style="margin:0 0 15px;background:#faf8ff"><h3>การแสดงผล</h3><div class="cookie-admin-checks">'+cookieAdminCheck('enabled','เปิดใช้งาน Popup Cookies','ให้แสดงก่อนเริ่มใช้งานเว็บไซต์',v.enabled)+cookieAdminCheck('show_close','แสดงปุ่มกากบาท','ปิดได้เฉพาะครั้งนั้น ไม่บันทึกความยินยอม',v.show_close)+cookieAdminCheck('show_reject','แสดงปุ่มปฏิเสธคุกกี้เสริม','อยู่ในหน้าตั้งค่าคุกกี้',v.show_reject)+cookieAdminCheck('illustration_enabled','แสดงภาพประกอบ','ใช้ภาพคุกกี้และโล่ หรืออัปโหลดภาพของร้าน',v.illustration_enabled)+'</div></div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>ข้อความบน Popup</h3><div class="cookie-admin-grid">'+cookieAdminField('title','หัวข้อ',v.title)+cookieAdminField('info_text','ข้อความในแถบแจ้งข้อมูล',v.info_text)+'</div>'+cookieAdminField('description','คำอธิบาย',v.description)+'</div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>ข้อความหน้า “ตั้งค่าคุกกี้”</h3>'+cookieAdminField('settings_title','หัวข้อหน้าตั้งค่า',v.settings_title)+cookieAdminField('settings_description','คำอธิบาย',v.settings_description)+'</div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>ประเภทคุกกี้</h3><p class="help">คุกกี้ที่จำเป็นจะเปิดตลอดเวลาและผู้เข้าชมปิดไม่ได้ ส่วนประเภทเสริมเลือกเปิด/ปิดได้</p>'+
   '<div class="cookie-admin-card" style="margin:10px 0;background:#fbf9ff"><h3>คุกกี้ที่จำเป็น · เปิดตลอดเวลา</h3>'+cookieAdminField('necessary_title','ชื่อประเภท',v.necessary_title)+cookieAdminField('necessary_description','รายละเอียด',v.necessary_description)+'</div>'+
   cookieAdminCheck('preferences_enabled','เปิดให้เลือกคุกกี้เพื่อการตั้งค่า','แสดงตัวเลือกนี้ในหน้าตั้งค่า',v.preferences_enabled)+cookieAdminField('preferences_title','ชื่อประเภท',v.preferences_title)+cookieAdminField('preferences_description','รายละเอียด',v.preferences_description)+
   cookieAdminCheck('analytics_enabled','เปิดให้เลือกคุกกี้วิเคราะห์','แสดงตัวเลือกนี้ในหน้าตั้งค่า',v.analytics_enabled)+cookieAdminField('analytics_title','ชื่อประเภท',v.analytics_title)+cookieAdminField('analytics_description','รายละเอียด',v.analytics_description)+
   cookieAdminCheck('marketing_enabled','เปิดให้เลือกคุกกี้การตลาด','แสดงตัวเลือกนี้ในหน้าตั้งค่า',v.marketing_enabled)+cookieAdminField('marketing_title','ชื่อประเภท',v.marketing_title)+cookieAdminField('marketing_description','รายละเอียด',v.marketing_description)+'</div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>ข้อความบนปุ่ม</h3><div class="cookie-admin-grid">'+cookieAdminField('settings_label','ปุ่มตั้งค่าคุกกี้',v.settings_label)+cookieAdminField('accept_label','ปุ่มยอมรับทั้งหมด',v.accept_label)+cookieAdminField('save_label','ปุ่มบันทึกการตั้งค่า',v.save_label)+cookieAdminField('reject_label','ปุ่มปฏิเสธคุกกี้เสริม',v.reject_label)+'</div>'+cookieAdminField('policy_url','ลิงก์นโยบายความเป็นส่วนตัว',v.policy_url,'url','ใช้ /privacy หรือ URL ที่ขึ้นต้นด้วย HTTPS')+'</div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>รูปภาพประกอบ</h3><div class="cookie-admin-image"><div id="cookie-illustration-preview">'+(v.illustration_url?'<img src="'+esc(v.illustration_url)+'" alt="ภาพคุกกี้">':'<span class="help">ใช้ภาพคุกกี้และโล่มาตรฐานของ CREAMYU</span>')+'</div><div><input type="hidden" id="cookie-illustration_url" value="'+esc(v.illustration_url||'')+'"><input type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadCookieIllustration(this)"><button type="button" class="btn btn-outline btn-small" style="margin-top:8px" onclick="clearCookieIllustration()">ใช้ภาพมาตรฐาน</button><p class="help">อัปโหลด JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB</p></div></div></div>'+
   '<div class="cookie-admin-card" style="margin:0 0 15px"><h3>ปรับแต่งหน้าต่างและสี</h3><div class="cookie-admin-grid">'+cookieAdminColor('panel_color','สีพื้นหลังหน้าต่าง',v.panel_color)+cookieAdminColor('accent_color','สีตกแต่ง',v.accent_color)+cookieAdminColor('title_color','สีหัวข้อ',v.title_color)+cookieAdminColor('text_color','สีข้อความ',v.text_color)+cookieAdminColor('primary_color','สีปุ่มหลัก',v.primary_color)+cookieAdminColor('overlay_color','สีพื้นหลังด้านนอก',v.overlay_color)+'</div><div class="cookie-admin-grid">'+
   '<div class="field"><label>ความทึบพื้นหลัง <strong id="cookie-overlay-opacity-value">'+v.overlay_opacity+'%</strong></label><input id="cookie-overlay_opacity" type="range" min="25" max="90" value="'+v.overlay_opacity+'" oninput="document.getElementById(\'cookie-overlay-opacity-value\').textContent=this.value+\'%\'"></div>'+
   '<div class="field"><label>ความโค้งมุมหน้าต่าง <strong id="cookie-panel-radius-value">'+v.panel_radius+' px</strong></label><input id="cookie-panel_radius" type="range" min="16" max="48" value="'+v.panel_radius+'" oninput="document.getElementById(\'cookie-panel-radius-value\').textContent=this.value+\' px\'"></div>'+
   '<div class="field"><label>ความกว้างหน้าต่าง <strong id="cookie-dialog-width-value">'+v.dialog_width+' px</strong></label><input id="cookie-dialog_width" type="range" min="760" max="1440" step="10" value="'+v.dialog_width+'" oninput="document.getElementById(\'cookie-dialog-width-value\').textContent=this.value+\' px\'"></div></div></div>'+
   '<div class="cookie-admin-preview-row"><span class="help">เมื่อบันทึกการตั้งค่า ระบบจะเพิ่มเวอร์ชันความยินยอม เพื่อให้ผู้เข้าชมตัดสินใจใหม่เมื่อเข้าครั้งถัดไป</span><button type="button" class="btn btn-soft btn-small" onclick="previewCookieConsentFromAdmin()"><i class="fa-regular fa-eye"></i> ดูตัวอย่าง Popup</button></div>'+
   '<button type="submit" class="btn btn-primary" style="width:100%" '+(editable?'':'disabled')+'><i class="fa-solid fa-floppy-disk"></i> บันทึกการตั้งค่า Cookies</button></form></div>';
  const form=document.getElementById('cookie-admin-form');
  if(form)form.onsubmit=async event=>{
   event.preventDefault();const button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;
   try{const saved=await api('/api/admin/cookie-settings',{method:'PUT',body:JSON.stringify(readCookieAdminForm())});cookieConsentSettings={...COOKIE_CONSENT_CLIENT_DEFAULTS,...(saved.settings||{})};state.config.cookie_consent=cookieConsentSettings;notify('บันทึกการตั้งค่า Cookies แล้ว ผู้เข้าชมจะเห็น Popup อีกครั้งเมื่อเข้าเว็บในครั้งถัดไป');await loadAdminCookieSettings();}
   catch(error){notify(error.message||'บันทึกการตั้งค่า Cookies ไม่สำเร็จ');if(button)button.disabled=false;}
  };
 }catch(error){box.innerHTML='<div class="notice-box">ไม่สามารถโหลดการตั้งค่า Cookies ได้: '+esc(error.message)+'</div>';}
}
async function init(){
 document.getElementById('year').textContent=new Date().getFullYear();
 const p=location.pathname;
 const currentSearch=new URLSearchParams(location.search);
 orderReviewDeepLinkId=currentSearch.get('review_order')||(p==='/reviews'?currentSearch.get('order'):'')||'';
 const isReviewDeepLink=!!orderReviewDeepLinkId;
 if(isReviewDeepLink&&(p!=='/'||!currentSearch.has('review_order')))history.replaceState(history.state,'','/?review_order='+encodeURIComponent(orderReviewDeepLinkId));
 const isHome=p==='/'||p===''||isReviewDeepLink;
 const postMatch=p.match(/^\/post\/([^/]+)\/?$/);
 const page=isReviewDeepLink?'home':postMatch?'post':p==='/games'?'games':p==='/signup'?'signup':p==='/signin'?'signin':p==='/terms'?'terms':p==='/privacy'?'privacy':p==='/orders'?'orders':p==='/admin'?'admin':p==='/account'?'account':p==='/wallet'?'wallet':p==='/agent'?'agent':p==='/announcements'?'announcements':p==='/notifications'?'notifications':p==='/reviews/all'?'reviews-all':p==='/reviews'?'reviews':p==='/messages'?'messages':p==='/ban-appeal'?'ban-appeal':'home';

 // Render the public homepage immediately; API requests must never hold the entire page hostage.
 updateNav();
 if(isHome)render('home');

 const [configResult,gamesResult,publicSettingsResult]=await Promise.allSettled([
  api('/api/config'),
  api('/api/games'),
  api('/api/public-settings')
 ]);
 if(configResult.status==='fulfilled'){
  state.config=configResult.value||{};
  state.user=state.config.user||null;
 }else{
  state.config=state.config||{};
 }
 if(gamesResult.status==='fulfilled'){
  state.games=gamesResult.value?.games||[];
 }else{
  state.games=[];
 }
 if(publicSettingsResult.status==='fulfilled'){
  const publicWebsite=publicSettingsResult.value?.website||{};
  state.config.website={...(state.config.website||{}),...publicWebsite};
  applyBrandIcon(publicWebsite.brand_icon_url||'');
 }
 updateNav();
 initCookieConsent(state.config.cookie_consent||null);
 mountCreamyuContactWidget(publicSettingsResult.status==='fulfilled'?publicSettingsResult.value?.contact_url||'':'');

 if(isHome){
  loadPublicPosts();
  const grid=document.getElementById('game-grid');
  if(grid){
   if(gamesResult.status==='fulfilled')filterHomeGames();
   else grid.innerHTML='<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-triangle-exclamation"></i><div>ไม่สามารถโหลดรายการเกมได้</div><button class="btn btn-soft" style="margin-top:10px" onclick="retryHomeGames()"><i class="fa-solid fa-rotate-right"></i> ลองอีกครั้ง</button></div>';
  }
 }else{
  render(page,{threadId:new URLSearchParams(location.search).get('thread')||''});
 }

 setupPwaNotifications();
 schedulePwaInstallGuide();
 if(state.user){startOrderReviewPromptPolling(!orderReviewDeepLinkId);if(orderReviewDeepLinkId)checkPendingOrderReview(orderReviewDeepLinkId);}
 const currentUrl=new URL(location.href),oauthError=currentUrl.searchParams.get('oauth_error'),connected=currentUrl.searchParams.get('connected'),oauthSuccess=currentUrl.searchParams.get('oauth')==='success';
 if(oauthError){notify(oauthError);currentUrl.searchParams.delete('oauth_error');history.replaceState(history.state,'',currentUrl.pathname+currentUrl.search+currentUrl.hash)}
 else if(connected){const labels={facebook:'Facebook',discord:'Discord',line:'LINE',x:'X',tiktok:'TikTok',steam:'Steam',roblox:'Roblox'};notify('เชื่อมต่อ '+(labels[connected]||connected)+' สำเร็จ');currentUrl.searchParams.delete('connected');history.replaceState(history.state,'',currentUrl.pathname+currentUrl.search+currentUrl.hash)}
 else if(oauthSuccess){notify('เข้าสู่ระบบด้วยแพลตฟอร์มสำเร็จ');currentUrl.searchParams.delete('oauth');history.replaceState(history.state,'',currentUrl.pathname+currentUrl.search+currentUrl.hash)}
}
function updateNav(){syncCreamyuContactWidgetVisibility();const route=location.pathname,active=route==='/games'?'games':route==='/orders'?'orders':route==='/'?'home':'';document.querySelectorAll('#bottom-nav [data-page]').forEach(button=>button.classList.toggle('current',button.dataset.page===active));const el=document.getElementById('nav-account');if(!el)return;const bell='<button class="btn btn-soft btn-small" onclick="go(&quot;notifications&quot;)" title="การแจ้งเตือน"><i class="fa-solid fa-bell"></i></button>';if(state.user){el.innerHTML='<div style="display:flex;gap:7px;align-items:center"><span style="color:#7d7185;font-size:12px;max-width:86px;overflow:hidden;text-overflow:ellipsis">'+esc(state.user.username)+'</span>'+bell+'<button class="btn btn-soft btn-small" onclick="go(&quot;wallet&quot;)" title="กระเป๋าเครดิต"><i class="fa-solid fa-wallet"></i></button><button class="btn btn-soft btn-small" onclick="go(&quot;orders&quot;)" title="ประวัติออเดอร์"><i class="fa-solid fa-receipt"></i></button>'+(state.user.role==='admin'?'<button class="btn btn-primary btn-small" onclick="go(&quot;admin&quot;)" title="หลังบ้าน" aria-label="หลังบ้าน"><i class="fa-solid fa-screwdriver-wrench"></i></button>':'')+'<button class="btn btn-plain" onclick="logout()" title="ออกจากระบบ"><i class="fa-solid fa-arrow-right-from-bracket"></i></button></div>'}else el.innerHTML='<button class="btn btn-primary" onclick="go(&quot;signin&quot;)"><i class="fa-regular fa-user"></i> เข้าสู่ระบบ</button>'}
async function refreshUser(){try{const d=await api('/api/auth/me');state.user=d.user||null}catch{state.user=null}updateNav();if(state.user)syncExistingPushSubscription();if(state.user)startOrderReviewPromptPolling();else stopOrderReviewPromptPolling();showAccountRestriction()}
async function checkPendingOrderReview(requestedOrderId=''){
 if(!state.user||activeOrderReviewPrompt||orderReviewPromptChecking||document.visibilityState==='hidden')return false;
 const root=document.getElementById('modal-root');if(root&&root.classList.contains('show'))return false;
 const preferredOrderId=String(requestedOrderId||orderReviewDeepLinkId||'').trim();
 orderReviewPromptChecking=true;
 try{
  const query=preferredOrderId?'?order_id='+encodeURIComponent(preferredOrderId):'';
  const data=await api('/api/reviews/pending'+query);
  const prompts=data.prompts||[];
  const prompt=preferredOrderId?prompts.find(item=>item.order_id===preferredOrderId):prompts.find(item=>!orderReviewDismissedSession.has(item.order_id));
  if(!prompt)return false;
  openOrderReviewPopup(prompt,data.facebook_url||'https://www.facebook.com/share/1K8dtTvccY/?mibextid=wwXIfr');
  if(orderReviewDeepLinkId===prompt.order_id){
   orderReviewDeepLinkId='';
   const current=new URL(location.href);current.searchParams.delete('review_order');current.searchParams.delete('order');
   history.replaceState(history.state,'',current.pathname+current.search+current.hash);
  }
  return true;
 }catch(error){return false}finally{orderReviewPromptChecking=false}
}
function startOrderReviewPromptPolling(checkImmediately=true){
 if(!state.user){stopOrderReviewPromptPolling();return}
 if(!orderReviewPromptPolling)orderReviewPromptPolling=setInterval(()=>checkPendingOrderReview(),5000);
 if(checkImmediately)checkPendingOrderReview();
}
function stopOrderReviewPromptPolling(){if(orderReviewPromptPolling){clearInterval(orderReviewPromptPolling);orderReviewPromptPolling=null}orderReviewPromptChecking=false}
function openOrderReviewPopup(prompt,facebookUrl){
 if(!prompt||activeOrderReviewPrompt)return;
 activeOrderReviewPrompt=prompt;activeOrderReviewFacebookUrl=facebookUrl||'';orderReviewRating=0;
 const image=prompt.image_url?'<img src="'+esc(prompt.image_url)+'" alt="'+esc(prompt.game_name_snapshot)+'">':'<i class="fa-solid fa-gamepad"></i>';
 const stars=[1,2,3,4,5].map(n=>'<button type="button" class="review-star" data-rating="'+n+'" onclick="setOrderReviewRating('+n+')" aria-label="ให้ '+n+' ดาว"><i class="fa-solid fa-star"></i></button>').join('');
 const html='<div class="review-success-wrap"><div class="review-success-art"><div class="review-success-bag" aria-hidden="true"><i class="fa-solid fa-lock review-bag-lock"></i><span class="review-bag-shine"></span></div><span class="review-success-check"><i class="fa-solid fa-check"></i></span><i class="fa-solid fa-sparkles review-success-spark one"></i><i class="fa-solid fa-star review-success-spark two"></i></div><div class="review-order-title"><span class="review-order-check"><i class="fa-solid fa-check"></i></span><span>คำสั่งซื้อของคุณสำเร็จแล้ว</span><span class="review-order-number">#'+esc(prompt.order_no)+'</span></div><div class="review-order-card"><div class="review-order-image">'+image+'</div><div class="review-order-copy"><strong>'+esc(prompt.game_name_snapshot||'รายการสั่งซื้อ')+'</strong><span>'+esc(prompt.package_name_snapshot||'')+'</span></div><div class="review-order-price">'+money(prompt.total_satang)+'</div></div><h2 class="review-prompt-heading">ฝากรีวิวให้ร้านหน่อยนะคะ</h2><p class="review-prompt-subtitle">เพื่อเป็นกำลังใจให้ทีมงาน CREAMYU</p><div class="review-rating-stars">'+stars+'</div><div id="review-rating-label" class="review-rating-label">แตะดาวเพื่อให้คะแนน 1–5 ดาว</div><textarea id="order-review-text" class="review-textarea" maxlength="2000" placeholder="เขียนความประทับใจหรือข้อเสนอแนะของคุณ..."></textarea><p class="review-thanks"><i class="fa-solid fa-heart"></i> ขอบคุณที่ไว้วางใจในการใช้บริการของ CREAMYU</p><button type="button" id="order-review-submit" class="review-submit-button" onclick="submitOrderReview()"><i class="fa-regular fa-star"></i> เขียนรีวิวเลย <i class="fa-solid fa-chevron-right"></i></button><a class="review-facebook-button" href="'+esc(activeOrderReviewFacebookUrl)+'" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-facebook"></i> เขียนรีวิวบน Facebook</a><p class="review-success-foot">รีวิวของคุณจะถูกบันทึกไว้ในรายการรีวิวของบัญชีนี้</p></div>';
 showModal(html);
 const root=document.getElementById('modal-root'),modal=root.querySelector('.modal');root.classList.add('review-open');if(modal)modal.classList.add('review-success-modal');
}
function setOrderReviewRating(rating){
 orderReviewRating=Math.max(0,Math.min(5,Number(rating)||0));
 document.querySelectorAll('.review-star').forEach(button=>button.classList.toggle('active',Number(button.dataset.rating)<=orderReviewRating));
 const label=document.getElementById('review-rating-label');if(label)label.textContent=orderReviewRating?['','ไม่พอใจ','พอใช้','ปานกลาง','ประทับใจ','ประทับใจมาก'][orderReviewRating]+' · '+orderReviewRating+'/5 ดาว':'แตะดาวเพื่อให้คะแนน 1–5 ดาว';
}
async function submitOrderReview(){
 const prompt=activeOrderReviewPrompt,text=String(document.getElementById('order-review-text')?.value||'').trim(),button=document.getElementById('order-review-submit');
 if(!prompt)return;
 if(!orderReviewRating){notify('กรุณาเลือกคะแนนดาวก่อนส่งรีวิว');return}
 if(!text){notify('กรุณาเขียนรีวิวก่อนส่ง');document.getElementById('order-review-text')?.focus();return}
 if(button){button.disabled=true;button.textContent='กำลังส่งรีวิว...'}
 try{await api('/api/reviews/'+encodeURIComponent(prompt.order_id),{method:'POST',body:JSON.stringify({rating:orderReviewRating,review_text:text})});activeOrderReviewPrompt=null;activeOrderReviewFacebookUrl='';orderReviewRating=0;closeModal();notify('ขอบคุณสำหรับรีวิวของคุณนะคะ','ส่งรีวิวเรียบร้อยแล้ว');if(location.pathname==='/reviews')customerReviews()}
 catch(error){notify(error.message||'ส่งรีวิวไม่สำเร็จ');if(button){button.disabled=false;button.innerHTML='<i class="fa-regular fa-star"></i> เขียนรีวิวเลย <i class="fa-solid fa-chevron-right"></i>'}}
}

function home(){app.innerHTML='<section class="hero"><div class="wrap"><div class="hero-card"><div class="hero-copy"><h1>CREAMYU SHOP</h1><p>เลือกเกม เลือกแพ็กเกจ แล้วสั่งซื้อได้ในไม่กี่ขั้นตอน ตรวจสอบสถานะคำสั่งซื้อได้จากบัญชีของคุณ</p><div class="hero-actions"><button id="hero-primary-btn" class="btn btn-primary" onclick="document.getElementById(&quot;games&quot;).scrollIntoView({behavior:&quot;smooth&quot;})">เลือกเกมที่ต้องการ <i class="fa-solid fa-arrow-right"></i></button><button id="hero-secondary-btn" class="btn btn-outline" onclick="go(&quot;orders&quot;)"><i class="fa-solid fa-clipboard-list"></i> ตรวจสอบออเดอร์</button></div></div><div class="hero-art" id="hero-art"><div class="orb one"></div><div class="orb two"></div><div class="hero-console"><i class="fa-solid fa-gamepad"></i></div><div class="float-tag a"><i class="fa-solid fa-bolt"></i> เติมสะดวก</div><div class="float-tag b"><i class="fa-solid fa-shield-halved"></i> ตรวจสอบทุกออเดอร์</div></div></div></div></section><section class="wheel-promo-section"><div class="wrap"><div class="wheel-promo-card"><div class="wheel-promo-art"><span class="wheel-promo-spark">✦</span><i class="fa-solid fa-gift"></i><span class="wheel-promo-spark second">✧</span></div><div class="wheel-promo-copy"><span class="wheel-promo-eyebrow">NEW YEAR SPECIAL · 25 DEC – 5 JAN</span><strong>วงล้อนำโชคปีใหม่ CREAMYU</strong><small>หมุนฟรีทุกวัน และรับสิทธิ์เพิ่มเมื่อเติมเกมสำเร็จ</small></div><button type="button" class="btn btn-primary" onclick="go(&quot;wheel&quot;)">หมุนวงล้อ <i class="fa-solid fa-arrow-right"></i></button></div></div></section><section class="section" id="store-posts"><div class="wrap"><div class="section-head"><div><h2>โพสต์จากร้านค้า</h2><p class="section-sub">ข่าวสาร โปรโมชั่น และกิจกรรมจาก CREAMYU</p></div></div><div id="public-posts-feed"><div class="help">กำลังโหลดโพสต์...</div></div></div></section><section class="section"><div class="wrap"><div class="banner-row" id="dynamic-banners"></div></div></section><section class="section" id="games"><div class="wrap"><div class="section-head home-games-head"><div><h2>เกมยอดนิยม</h2><p class="section-sub">เลือกเกมที่ต้องการเติมได้เลย</p></div><button type="button" class="btn btn-soft home-games-view-all" onclick="go(&quot;games&quot;)">ดูเกมทั้งหมด <i class="fa-solid fa-arrow-right"></i></button></div><label class="game-search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input id="game-search-input" type="search" placeholder="ค้นหาเกม เช่น Free Fire, RoV" aria-label="ค้นหาเกม" autocomplete="off" oninput="filterHomeGames()"></label><div class="game-grid" id="game-grid">'+gameCards(state.games)+'</div><div class="home-games-more"><button type="button" class="home-games-more-button" onclick="go(&quot;games&quot;)"><span class="home-games-more-icon"><i class="fa-solid fa-gamepad"></i></span><span class="home-games-more-copy"><strong>เกมอื่น ๆ อีกเพียบ</strong><small>คลิกเพื่อดูรายเกมทั้งหมด</small></span><span class="home-games-more-arrow"><i class="fa-solid fa-arrow-right"></i></span></button></div></div></section><section class="section" id="customer-reviews"><div class="wrap"><div class="section-head"><div><h2>รีวิวจากลูกค้า</h2><p class="section-sub">ความประทับใจจากลูกค้าที่ใช้บริการ CREAMYU</p></div></div><div id="public-review-list"><div class="empty">กำลังโหลดรีวิวจากลูกค้า...</div></div><div class="public-review-actions"><button id="public-reviews-more" class="btn btn-soft" style="display:none" onclick="go(&quot;reviews-all&quot;)">ดูรีวิวเพิ่มเติม <i class="fa-solid fa-arrow-right"></i></button></div></div></section><section class="section" id="how"><div class="wrap"><div class="section-head"><div><h2>ใช้บริการง่าย ๆ ใน 3 ขั้นตอน</h2></div></div><div class="banner-row"><div class="panel-card"><div class="contact-icon"><i class="fa-solid fa-gamepad"></i></div><h3>1. เลือกเกมและแพ็กเกจ</h3><p class="section-sub">เลือกสินค้าที่ต้องการและกรอก UID ผู้เล่นให้ถูกต้อง</p></div><div class="panel-card"><div class="contact-icon"><i class="fa-solid fa-cloud-arrow-up"></i></div><h3>2. ชำระเงินและแนบสลิป</h3><p class="section-sub">ส่งหลักฐานการโอนเพื่อรอแอดมินตรวจสอบ</p></div><div class="panel-card"><div class="contact-icon"><i class="fa-solid fa-circle-check"></i></div><h3>3. ติดตามสถานะ</h3><p class="section-sub">ตรวจสอบการดำเนินการได้จากประวัติคำสั่งซื้อ</p></div><div class="panel-card"><div class="contact-icon"><i class="fa-solid fa-headset"></i></div><h3>มีปัญหาให้ติดต่อแอดมิน</h3><p class="section-sub">แจ้งเลขออเดอร์เพื่อให้ทีมงานช่วยตรวจสอบ</p></div></div></div></section><section class="section" id="contact"><div class="wrap"><div class="contact-card"><div class="contact-info"><div class="contact-icon"><i class="fa-solid fa-headset"></i></div><div><strong>ต้องการความช่วยเหลือ?</strong><div class="section-sub">ติดต่อแอดมิน CREAMYU เพื่อสอบถามข้อมูลหรือแจ้งปัญหา</div></div></div><a class="btn btn-soft" id="contact-btn" href="#" target="_blank" rel="noopener"><i class="fa-brands fa-line"></i> ติดต่อแอดมิน</a></div></div></section>';loadPublicSettings();loadPublicPosts();loadPublicReviews()}
async function loadPublicReviews(){
 const box=document.getElementById('public-review-list'),more=document.getElementById('public-reviews-more');
 if(!box)return;
 try{
  const data=await api('/api/reviews/public?limit=3&offset=0'),rows=data.reviews||[];
  box.innerHTML=rows.length?'<div class="public-review-grid">'+rows.map(publicReviewCardMarkup).join('')+'</div>':'<div class="public-review-empty"><i class="fa-regular fa-star"></i><div>ยังไม่มีรีวิวจากลูกค้า</div><p class="help">รีวิวจากลูกค้าจะปรากฏที่นี่หลังส่งรีวิวสำเร็จ</p></div>';
  if(more)more.style.display=Number(data.total||0)>3?'inline-flex':'none';
 }catch(error){
  box.innerHTML='<div class="public-review-empty">ไม่สามารถโหลดรีวิวจากลูกค้าได้ในขณะนี้</div>';
  if(more)more.style.display='none';
 }
}
function publicReviewDate(value){
 const raw=String(value||'').trim();
 if(!raw)return '';
 const stamp=/Z$|[+-]\d{2}:\d{2}$/.test(raw)?raw:raw.replace(' ','T')+'Z';
 const date=new Date(stamp);
 if(Number.isNaN(date.getTime()))return '';
 return date.toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'})+' · '+date.toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});
}
function publicReviewCardMarkup(review){
 const name=String(review.display_name||'สมาชิก CREAMYU');
 const avatar=String(review.avatar_url||'');
 const avatarMarkup=avatar.startsWith('https://')?'<img src="'+esc(avatar)+'" alt="โปรไฟล์ '+esc(name)+'" loading="lazy" referrerpolicy="no-referrer">':esc(name.trim().charAt(0)||'C');
 const rating=Math.max(1,Math.min(5,Number(review.rating)||1));
 const product=[review.game_name_snapshot,review.package_name_snapshot].filter(Boolean).join(' · ')||'รายการสั่งซื้อ CREAMYU';
 return '<article class="public-review-card"><div class="public-review-user"><div class="public-review-avatar">'+avatarMarkup+'</div><div class="public-review-user-copy"><strong>'+esc(name)+'</strong><div class="public-review-date">'+esc(publicReviewDate(review.created_at))+'</div></div></div><div class="public-review-stars" aria-label="'+rating+' จาก 5 ดาว">'+('★'.repeat(rating)+'☆'.repeat(5-rating))+'</div><div class="public-review-product"><i class="fa-solid fa-bag-shopping"></i> สั่งซื้อ: '+esc(product)+'</div><p class="public-review-text">'+esc(review.review_text||'')+'</p></article>';
}
async function publicReviewsPage(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="section-head"><div><div class="section-kicker">CUSTOMER REVIEWS</div><h1 style="font-size:26px;margin:0 0 5px">รีวิวจากลูกค้าทั้งหมด</h1><p class="section-sub">เสียงตอบรับจากลูกค้าที่ใช้บริการ CREAMYU</p><p id="public-reviews-total" class="help" style="margin-top:6px">กำลังโหลดรีวิว...</p></div><button class="btn btn-soft btn-small" onclick="go(&quot;home&quot;)"><i class="fa-solid fa-arrow-left"></i> กลับหน้าแรก</button></div><div id="public-reviews-page-list"><div class="empty">กำลังโหลดรีวิว...</div></div><button id="public-reviews-load-more" class="btn btn-outline public-review-load-more" style="display:none">โหลดรีวิวเพิ่มเติม <i class="fa-solid fa-chevron-down"></i></button></div></div>';
 const box=document.getElementById('public-reviews-page-list'),more=document.getElementById('public-reviews-load-more'),totalLabel=document.getElementById('public-reviews-total');
 let offset=0,total=0,loading=false;
 const loadMore=async()=>{
  if(loading||(offset>=total&&offset>0))return;
  loading=true;more.disabled=true;more.textContent='กำลังโหลด...';
  try{
   const data=await api('/api/reviews/public?limit=30&offset='+offset),rows=data.reviews||[];
   total=Number(data.total||0);if(totalLabel)totalLabel.textContent='รีวิวทั้งหมด '+total+' รายการ';
   if(offset===0&&!rows.length)box.innerHTML='<div class="public-review-empty"><i class="fa-regular fa-star"></i><div>ยังไม่มีรีวิวจากลูกค้า</div></div>';
   else if(rows.length)box.insertAdjacentHTML('beforeend','<div class="public-review-grid">'+rows.map(publicReviewCardMarkup).join('')+'</div>');
   offset+=rows.length;
   more.style.display=offset<total?'flex':'none';
   more.innerHTML='โหลดรีวิวเพิ่มเติม <i class="fa-solid fa-chevron-down"></i>';
  }catch(error){
   if(offset===0)box.innerHTML='<div class="public-review-empty">ไม่สามารถโหลดรีวิวได้: '+esc(error.message)+'</div>';
   more.style.display='none';
  }finally{loading=false;more.disabled=false}
 };
 more.onclick=loadMore;
 await loadMore();
}
function gameCardMarkup(g,preview){
 const style=["standard","soft","contrast"].includes(g.card_style)?g.card_style:"standard";
 const fit=["cover","contain"].includes(g.card_image_fit)?g.card_image_fit:"cover";
 const ratios={"16/9":"16 / 9","4/3":"4 / 3","1/1":"1 / 1","3/2":"3 / 2"};
 const ratio=ratios[g.card_image_ratio]||ratios["16/9"];
 const positions={center:"center center",top:"center top",bottom:"center bottom",left:"left center",right:"right center"};
 const position=positions[g.card_image_position]||positions.center;
 const cardRadius=[12,16,20,24,28].includes(Number(g.card_radius))?Number(g.card_radius):20;
 const imageRadius=[8,12,16,20].includes(Number(g.card_image_radius))?Number(g.card_image_radius):15;
 const background=fit==="contain"?"#f5f0f4":"linear-gradient(135deg,#fff0f7,#f0ebff)";
 const description=g.description==="นำเข้าข้อมูลจาก 24Term"?"เลือกแพ็กเกจเพื่อสั่งเติม":(g.description||"เลือกแพ็กเกจเพื่อสั่งเติม");
 return '<article class="game-card card-style-'+style+'" style="border-radius:'+cardRadius+'px"><div class="game-cover" style="height:auto;aspect-ratio:'+ratio+';border-radius:'+imageRadius+'px;background:'+background+'">'+(g.image_url?'<img src="'+esc(g.image_url)+'" alt="'+esc(g.name)+'" style="object-fit:'+fit+';object-position:'+position+'">':'<i class="fa-solid fa-gamepad"></i>')+'</div><h3>'+esc(g.name||"ชื่อเกม")+'</h3><p>'+esc(description)+'</p><div class="game-bottom"><span class="game-tag">'+(g.is_featured?'ยอดนิยม':'เติมเกม')+'</span>'+(preview?'<span class="btn btn-soft">ตัวอย่าง <i class="fa-solid fa-chevron-right"></i></span>':'<button class="btn btn-soft" onclick="openGame(&quot;'+esc(g.id)+'&quot;)">เลือกเกม <i class="fa-solid fa-chevron-right"></i></button>')+'</div></article>';
}
function gameCards(games){if(!games.length)return '<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-gamepad"></i><div>ยังไม่มีรายการเกมที่เปิดให้บริการ</div></div>';return games.map(g=>gameCardMarkup(g,false)).join('')}
function gamesPage(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><section class="section" style="padding-top:8px"><div class="section-head"><div><h1 style="font-size:26px;margin:0 0 5px">เกมทั้งหมด</h1><p class="section-sub">เลือกเกมที่ต้องการเติมได้เลย</p></div></div><label class="game-search"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input id="games-page-search" type="search" placeholder="ค้นหาเกม เช่น Free Fire, RoV" aria-label="ค้นหาเกม" autocomplete="off" oninput="filterGamesPage()"></label><div class="game-grid" id="games-page-grid">'+gameCards(state.games)+'</div></section></div></div>';
 if(!Array.isArray(state.games)||!state.games.length)retryGamesPage();
}
function filterGamesPage(){
 const input=document.getElementById("games-page-search"),grid=document.getElementById("games-page-grid");
 if(!input||!grid)return;
 const query=input.value.trim().toLocaleLowerCase(),games=Array.isArray(state.games)?state.games:[];
 if(!query){grid.innerHTML=gameCards(games);return}
 const filtered=games.filter(game=>[game.name,game.description].some(value=>String(value||"").toLocaleLowerCase().includes(query)));
 grid.innerHTML=filtered.length?gameCards(filtered):'<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-magnifying-glass"></i><div>ไม่พบเกมที่ค้นหา “'+esc(input.value.trim())+'”</div><small>ลองตรวจสอบคำค้นหาอีกครั้ง</small></div>';
}
async function retryGamesPage(){
 const grid=document.getElementById("games-page-grid");
 if(grid)grid.innerHTML='<div class="empty" style="grid-column:1/-1">กำลังโหลดรายการเกม...</div>';
 try{
  const result=await api("/api/games");
  state.games=result.games||[];
  filterGamesPage();
 }catch(error){
  if(grid)grid.innerHTML='<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-triangle-exclamation"></i><div>ยังโหลดรายการเกมไม่ได้</div><small>'+esc(error.message||"กรุณาลองใหม่อีกครั้ง")+'</small><button class="btn btn-soft" style="margin-top:10px" onclick="retryGamesPage()"><i class="fa-solid fa-rotate-right"></i> ลองอีกครั้ง</button></div>';
 }
}
function filterHomeGames(){
 const input=document.getElementById("game-search-input"),grid=document.getElementById("game-grid");
 if(!input||!grid)return;
 const query=input.value.trim().toLocaleLowerCase();
 const games=Array.isArray(state.games)?state.games:[];
 if(!query){grid.innerHTML=gameCards(games.slice(0,6));return;}
 const filtered=games.filter(game=>[game.name,game.description].some(value=>String(value||"").toLocaleLowerCase().includes(query)));
 const visible=filtered.slice(0,6);
 grid.innerHTML=visible.length?gameCards(visible):'<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-magnifying-glass"></i><div>ไม่พบเกมที่ค้นหา “'+esc(input.value.trim())+'”</div><small>ลองตรวจสอบคำค้นหาอีกครั้ง</small></div>';
}
async function retryHomeGames(){
 const grid=document.getElementById('game-grid');
 if(grid)grid.innerHTML='<div class="empty" style="grid-column:1/-1">กำลังโหลดรายการเกม...</div>';
 try{
  const result=await api('/api/games');
  state.games=result.games||[];
  filterHomeGames();
 }catch(error){
  if(grid)grid.innerHTML='<div class="empty" style="grid-column:1/-1"><i class="fa-solid fa-triangle-exclamation"></i><div>ยังโหลดรายการเกมไม่ได้</div><small>'+esc(error.message||'กรุณาลองใหม่อีกครั้ง')+'</small><button class="btn btn-soft" style="margin-top:10px" onclick="retryHomeGames()"><i class="fa-solid fa-rotate-right"></i> ลองอีกครั้ง</button></div>';
 }
}
function updateGameCardPreview(){
 const form=document.getElementById("game-form"),box=document.getElementById("game-card-preview");
 if(!form||!box)return;
 const image=document.querySelector("#game-image-preview img");
 const value=name=>form.elements[name]?.value;
 const sample={
  id:"preview",
  name:value("name")||"ชื่อเกม",
  description:value("description")||"เลือกแพ็กเกจเพื่อสั่งเติม",
  image_url:image?image.src:"",
  is_featured:!!form.elements.featured?.checked,
  card_style:value("card_style"),
  card_image_fit:value("card_image_fit"),
  card_image_ratio:value("card_image_ratio"),
  card_image_position:value("card_image_position"),
  card_radius:Number(value("card_radius")),
  card_image_radius:Number(value("card_image_radius"))
 };
 box.innerHTML='<div class="game-card-preview">'+gameCardMarkup(sample,true)+'</div><p class="game-preview-note">ตัวอย่างการ์ดบนหน้าเว็บไซต์</p>';
}
function heroHexToRgba(hex,opacity=1){
 const match=String(hex||'').match(/^#([0-9a-f]{6})$/i);
 if(!match)return 'rgba(185,119,148,'+Math.max(0,Math.min(1,Number(opacity)||0))+')';
 const value=match[1],r=parseInt(value.slice(0,2),16),g=parseInt(value.slice(2,4),16),b=parseInt(value.slice(4,6),16);
 return 'rgba('+r+','+g+','+b+','+Math.max(0,Math.min(1,Number(opacity)||0))+')';
}
function applyBrandIcon(url){
 const value=String(url||'').trim();
 const valid=value.startsWith('/media/')&&/^[0-9a-f-]{36}$/i.test(value.slice(7));
 const root=document.documentElement;
 if(valid){
  root.classList.add('has-custom-brand-icon');
  root.style.setProperty('--creamyu-brand-icon-url','url("'+value+'")');
 }else{
  root.classList.remove('has-custom-brand-icon');
  root.style.removeProperty('--creamyu-brand-icon-url');
 }
 const brand=document.getElementById('site-brand-mark');
 if(brand)brand.innerHTML=valid?'<img src="'+esc(value)+'" alt="CREAMYU">':'<i class="fa-solid fa-gamepad"></i>';
}
function openCreamyuAdminChatProfile(){
 const data=adminChatData||{},customer=data.customer||{},orders=data.orders||[];
 const rows=orders.length?orders.map(order=>'<tr><td><strong>'+esc(order.order_no)+'</strong></td><td>'+esc(order.game_name_snapshot)+'<br><span class="help">'+esc(order.package_name_snapshot)+'</span></td><td>'+money(order.total_satang)+'</td><td><span class="status '+(order.order_status==='completed'?'ok':order.order_status==='failed'?'bad':'pending')+'">'+esc(statusText(order.order_status))+'</span></td><td><button class="btn btn-soft btn-small" onclick="openAdminChatOrderDetails(\''+esc(order.id)+'\')">ดูรายละเอียด</button></td></tr>').join(''):'<tr><td colspan="5" class="help">ลูกค้ายังไม่มีคำสั่งซื้อ</td></tr>';
 adminChatProfileOpen=true;
 showModal('<div class="panel-head"><h2>โปรไฟล์ลูกค้า</h2><button class="btn btn-soft btn-small" onclick="returnFromAdminChatProfile()">กลับสู่แชท</button></div><div class="panel-card"><strong>'+esc(customer.username||'ลูกค้า')+'</strong><div class="help">'+esc(customer.email||'ไม่มีอีเมล')+'</div><div class="help">สมัครเมื่อ '+esc(chatThaiTime(customer.created_at))+'</div><div class="help">สถานะบัญชี: '+esc(customer.account_status||'active')+'</div></div><h3 style="margin-top:18px">ประวัติคำสั่งซื้อทั้งหมด</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>เลขออเดอร์</th><th>รายการ</th><th>ยอด</th><th>สถานะ</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>');
}
function returnFromAdminChatProfile(){
 adminChatProfileOpen=false;
 if(adminChatData){renderAdminChatModal(adminChatData);return;}
 closeModal();
}
function creamyuContactPanelMarkup(){
 const hasLine=!!creamyuContactUrl;
 return '<div class="creamyu-contact-panel" id="creamyu-contact-panel" hidden><div class="creamyu-contact-head" id="creamyu-contact-drag-handle"><span class="creamyu-contact-head-icon"><i class="fa-solid fa-headset"></i></span><strong>ติดต่อแอดมิน</strong><button type="button" aria-label="ปิดหน้าต่างติดต่อ" onclick="closeCreamyuContactPanel()"><i class="fa-solid fa-xmark"></i></button></div><p class="creamyu-contact-subtitle">สอบถาม / แจ้งปัญหา / ขอความช่วยเหลือ</p><div class="creamyu-contact-options">'+(hasLine?'<a class="creamyu-contact-option" id="creamyu-contact-line" href="'+esc(creamyuContactUrl)+'" target="_blank" rel="noopener noreferrer"><span class="creamyu-contact-option-icon line"><i class="fa-brands fa-line"></i></span><span>แชทผ่าน LINE</span><i class="fa-solid fa-chevron-right"></i></a>':'')+'<button type="button" class="creamyu-contact-option" onclick="openCreamyuWebsiteContact()"><span class="creamyu-contact-option-icon web"><i class="fa-solid fa-comments"></i></span><span>ติดต่อผ่านเว็บไซต์</span><i class="fa-solid fa-chevron-right"></i></button></div></div>';
}
function enableCreamyuContactDrag(){
 const root=document.getElementById('creamyu-contact-widget'),handle=document.getElementById('creamyu-contact-drag-handle');
 if(!root||!handle||handle.dataset.dragBound==='1')return;
 handle.dataset.dragBound='1';
 let drag=null;
 handle.addEventListener('pointerdown',event=>{
  if(event.target.closest('button'))return;
  const rect=root.getBoundingClientRect();
  root.style.left=rect.left+'px';root.style.top=rect.top+'px';root.style.right='auto';root.style.bottom='auto';
  drag={x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
  try{handle.setPointerCapture(event.pointerId)}catch{}
  event.preventDefault();
 });
 handle.addEventListener('pointermove',event=>{
  if(!drag)return;
  const width=root.offsetWidth,height=root.offsetHeight;
  const left=Math.max(6,Math.min(window.innerWidth-width-6,drag.left+event.clientX-drag.x));
  const top=Math.max(6,Math.min(window.innerHeight-height-6,drag.top+event.clientY-drag.y));
  root.style.left=left+'px';root.style.top=top+'px';
 });
 const endDrag=()=>{
  if(!drag)return;
  drag=null;
  const rect=root.getBoundingClientRect();
  try{localStorage.setItem('creamyu_contact_position',JSON.stringify({x:Math.round(rect.left),y:Math.round(rect.top)}))}catch{}
 };
 handle.addEventListener('pointerup',endDrag);handle.addEventListener('pointercancel',endDrag);
}
function enableCreamyuContactLauncherDrag(root){
 const launcher=root?.querySelector('.creamyu-contact-launcher');
 if(!root||!launcher||launcher.dataset.dragBound==='1')return;
 launcher.dataset.dragBound='1';
 let drag=null;
 launcher.addEventListener('pointerdown',event=>{
  if(event.pointerType==='mouse'&&event.button!==0)return;
  const rect=root.getBoundingClientRect();
  drag={pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,left:rect.left,top:rect.top,moved:false};
  try{launcher.setPointerCapture(event.pointerId)}catch{}
 });
 launcher.addEventListener('pointermove',event=>{
  if(!drag||drag.pointerId!==event.pointerId)return;
  const dx=event.clientX-drag.startX,dy=event.clientY-drag.startY;
  if(!drag.moved&&Math.hypot(dx,dy)<5)return;
  drag.moved=true;
  const width=root.offsetWidth,height=root.offsetHeight;
  const left=Math.max(6,Math.min(window.innerWidth-width-6,drag.left+dx));
  const top=Math.max(6,Math.min(window.innerHeight-height-6,drag.top+dy));
  root.style.left=left+'px';root.style.top=top+'px';root.style.right='auto';root.style.bottom='auto';
 });
 const finish=event=>{
  if(!drag||drag.pointerId!==event.pointerId)return;
  const moved=drag.moved;drag=null;
  if(!moved)return;
  launcher.dataset.suppressClick='1';
  const rect=root.getBoundingClientRect();
  try{localStorage.setItem('creamyu_contact_position',JSON.stringify({x:Math.round(rect.left),y:Math.round(rect.top)}))}catch{}
  setTimeout(()=>{delete launcher.dataset.suppressClick},350);
 };
 launcher.addEventListener('pointerup',finish);
 launcher.addEventListener('pointercancel',finish);
}
function handleCreamyuContactLauncherClick(event){
 const launcher=event.currentTarget;
 if(launcher?.dataset.suppressClick==='1'){
  delete launcher.dataset.suppressClick;
  event.preventDefault();event.stopPropagation();return;
 }
 toggleCreamyuContactPanel();
}
function hideCreamyuContactWidget(event){
 event.preventDefault();event.stopPropagation();
 const root=document.getElementById('creamyu-contact-widget');
 if(root)root.hidden=true;
}
function mountCreamyuContactWidget(contactUrl){
 const value=String(contactUrl||'').trim();
 try{const parsed=new URL(value);creamyuContactUrl=['https:','http:'].includes(parsed.protocol)?parsed.href:''}catch{creamyuContactUrl=''}
 // Keep the widget mounted but hidden for administrators and owner accounts.
 // Its panel is positioned outside the launcher's layout, so opening it never moves the button.

 let root=document.getElementById('creamyu-contact-widget');
 if(!root){
  document.body.insertAdjacentHTML('beforeend','<div id="creamyu-contact-widget" class="creamyu-contact-widget">'+creamyuContactPanelMarkup()+'<div class="creamyu-contact-launcher-wrap"><button type="button" class="creamyu-contact-launcher" aria-label="ลากเพื่อย้ายตำแหน่ง หรือกดเพื่อเปิดช่องทางติดต่อ" onclick="handleCreamyuContactLauncherClick(event)"><i class="fa-solid fa-headset"></i><span>ติดต่อแอดมิน</span><i class="fa-solid fa-chevron-up"></i></button><button type="button" class="creamyu-contact-launcher-close" aria-label="ปิดปุ่มติดต่อแอดมิน" title="ปิด" onclick="hideCreamyuContactWidget(event)"><i class="fa-solid fa-xmark"></i></button></div></div>');
  root=document.getElementById('creamyu-contact-widget');
  try{
   const saved=JSON.parse(localStorage.getItem('creamyu_contact_position')||'null');
   if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.y)){root.style.left=saved.x+'px';root.style.top=saved.y+'px';root.style.right='auto';root.style.bottom='auto'}
  }catch{}
 }else{
  const panel=root.querySelector('#creamyu-contact-panel');
  if(panel&&!panel.querySelector('#creamyu-contact-order-list')){
   panel.outerHTML=creamyuContactPanelMarkup();
  }else if(panel){
   const line=panel.querySelector('#creamyu-contact-line'),options=panel.querySelector('.creamyu-contact-options');
   if(line){if(creamyuContactUrl){line.href=creamyuContactUrl;line.style.display='flex'}else line.remove()}
   else if(creamyuContactUrl&&options)options.insertAdjacentHTML('afterbegin','<a class="creamyu-contact-option" id="creamyu-contact-line" href="'+esc(creamyuContactUrl)+'" target="_blank" rel="noopener noreferrer"><span class="creamyu-contact-option-icon line"><i class="fa-brands fa-line"></i></span><span>แชทผ่าน LINE</span><i class="fa-solid fa-chevron-right"></i></a>');
  }
 }
 enableCreamyuContactDrag();
 enableCreamyuContactLauncherDrag(root);
 syncCreamyuContactWidgetVisibility();
}
function shouldHideCreamyuContactWidget(){
 let path=location.pathname||'/';while(path.length>1&&path.endsWith('/'))path=path.slice(0,-1);
 const adminRoute=path==='/admin'||path.startsWith('/admin/');
 const role=String(state.user?.role||'').toLowerCase();
 const owner=state.user?.is_owner===true||Number(state.user?.is_owner||0)===1;
 return adminRoute||role==='admin'||owner;
}
function syncCreamyuContactWidgetVisibility(){
 const root=document.getElementById('creamyu-contact-widget');
 if(!root)return;
 root.hidden=shouldHideCreamyuContactWidget();
 if(root.hidden){
  const panel=root.querySelector('#creamyu-contact-panel');
  if(panel)panel.hidden=true;
 }
}
function toggleCreamyuContactPanel(){
 const panel=document.getElementById('creamyu-contact-panel');if(panel)panel.hidden=!panel.hidden;
}
function closeCreamyuContactPanel(){
 const panel=document.getElementById('creamyu-contact-panel');if(panel)panel.hidden=true;
}
function restoreCreamyuContactPanel(){
 const root=document.getElementById('creamyu-contact-widget');if(!root)return;
 const panel=root.querySelector('#creamyu-contact-panel');
 if(panel)panel.outerHTML=creamyuContactPanelMarkup();
 enableCreamyuContactDrag();
}
async function openCreamyuWebsiteContact(){
 if(!state.user){closeCreamyuContactPanel();notify('กรุณาเข้าสู่ระบบก่อนติดต่อผ่านเว็บไซต์');go('signin');return}
 const panel=document.getElementById('creamyu-contact-panel');if(!panel)return;
 panel.innerHTML='<div class="creamyu-contact-head" id="creamyu-contact-drag-handle"><span class="creamyu-contact-head-icon"><i class="fa-solid fa-comments"></i></span><strong>ติดต่อผ่านเว็บไซต์</strong><button type="button" aria-label="ย้อนกลับ" onclick="restoreCreamyuContactPanel()"><i class="fa-solid fa-arrow-left"></i></button></div><p class="creamyu-contact-subtitle">เลือกคำสั่งซื้อที่ต้องการสอบถาม หรือกดข้ามได้</p><div class="creamyu-contact-picker" id="creamyu-contact-order-list"><div class="help">กำลังโหลดคำสั่งซื้อ...</div></div><div class="creamyu-contact-picker-actions"><button type="button" class="btn btn-outline btn-small" onclick="startCreamyuCustomerChat(null)">ข้าม</button><button type="button" class="btn btn-primary btn-small" id="creamyu-contact-start" disabled onclick="startCreamyuCustomerChat(document.querySelector(\'input[name=creamyu-contact-order]:checked\')?.value||null)">เริ่มการสนทนา</button></div>';
 enableCreamyuContactDrag();
 try{
  const data=await api('/api/orders'),box=document.getElementById('creamyu-contact-order-list'),start=document.getElementById('creamyu-contact-start');
  if(!box)return;
  const orders=data.orders||[];
  if(!orders.length){box.innerHTML='<div class="help">ยังไม่มีคำสั่งซื้อ คุณสามารถข้ามและเริ่มการสนทนาได้</div>';return}
  box.innerHTML=orders.slice(0,30).map(order=>'<label class="creamyu-contact-order"><input type="radio" name="creamyu-contact-order" value="'+esc(order.id)+'" onchange="document.getElementById(\'creamyu-contact-start\').disabled=false"><span><strong>'+esc(order.order_no)+'</strong><small>'+esc(order.game_name_snapshot)+' · '+esc(order.package_name_snapshot)+'</small></span><b>'+money(order.total_satang)+'</b></label>').join('');
  if(start)start.disabled=true;
 }catch(error){const box=document.getElementById('creamyu-contact-order-list');if(box)box.innerHTML='<div class="help">โหลดคำสั่งซื้อไม่สำเร็จ กรุณาลองใหม่ หรือกดข้าม</div>'}
}
async function startCreamyuCustomerChat(orderId){
 if(!state.user){closeCreamyuContactPanel();notify('กรุณาเข้าสู่ระบบก่อนติดต่อผ่านเว็บไซต์');go('signin');return}
 try{
  const result=await api('/api/chat/start',{method:'POST',body:JSON.stringify({order_id:orderId||null})});
  closeCreamyuContactPanel();
  go('messages',{threadId:result.thread.id});
 }catch(error){notify(error.message||'เริ่มการสนทนาไม่สำเร็จ')}
}
async function contactOrderAdmin(orderId){await startCreamyuCustomerChat(orderId)}
async function loadPublicSettings(){
 const [settingsResult,bannersResult]=await Promise.allSettled([api('/api/public-settings'),api('/api/banners')]);
 const d=settingsResult.status==='fulfilled'?settingsResult.value||{}:{},banners=bannersResult.status==='fulfilled'?bannersResult.value||{}:{};
 const contactUrl=String(d.contact_url||'').trim();
 const setContactLink=element=>{
  if(!element)return;
  element.onclick=null;
  if(contactUrl){element.href=contactUrl;element.target='_blank';element.rel='noopener noreferrer';}
  else{element.href='#';element.removeAttribute('target');element.onclick=event=>{event.preventDefault();notify('ช่องทางติดต่อแอดมินยังไม่ได้ตั้งค่า','แจ้งให้ทราบ')}}
 };
 setContactLink(document.getElementById('contact-btn'));
 mountCreamyuContactWidget(contactUrl);
 setContactLink(document.getElementById('footer-contact-link'));
 const website=d.website||{};
 applyWebsiteTheme(website);
 applyBrandIcon(website.brand_icon_url||'');
 const heroCard=document.querySelector('.hero-card');
 if(heroCard){
  const hasImage=!!website.hero_image_url;
  heroCard.classList.toggle('has-custom-background',hasImage);
  if(hasImage)heroCard.style.setProperty('--hero-bg-image','url('+JSON.stringify(website.hero_image_url)+')');
  else heroCard.style.removeProperty('--hero-bg-image');
  const positions={center:'center center',top:'center top',bottom:'center bottom',left:'left center',right:'right center'};
  heroCard.style.setProperty('--hero-bg-position',positions[website.hero_bg_position]||'center center');
  heroCard.style.setProperty('--hero-bg-zoom',String(Math.max(.8,Math.min(1.8,Number(website.hero_bg_zoom??100)/100))));
  heroCard.style.setProperty('--hero-overlay-color',/^#[0-9a-f]{6}$/i.test(website.hero_bg_overlay_color||'')?website.hero_bg_overlay_color:'#ffffff');
  heroCard.style.setProperty('--hero-overlay-opacity',String(Math.max(0,Math.min(.95,Number(website.hero_bg_overlay_opacity??20)/100))));
  heroCard.style.setProperty('--hero-title-color',website.hero_title_color||'#2d2334');
  heroCard.style.setProperty('--hero-copy-color',website.hero_copy_color||'#65596d');
  heroCard.style.setProperty('--hero-title-size',(Math.max(28,Math.min(56,Number(website.hero_title_size)||50)))+'px');
  heroCard.style.setProperty('--hero-copy-size',(Math.max(13,Math.min(22,Number(website.hero_copy_size)||15)))+'px');
  heroCard.style.setProperty('--hero-button-scale',String(Math.max(.8,Math.min(1.3,Number(website.hero_button_scale??100)/100))));
  heroCard.style.setProperty('--hero-title-weight',String(website.hero_title_weight??700));
  heroCard.style.setProperty('--hero-copy-weight',String(website.hero_copy_weight??500));
  heroCard.style.setProperty('--hero-button-weight',String(website.hero_button_weight??600));
 }
 const primary=document.getElementById('hero-primary-btn'),secondary=document.getElementById('hero-secondary-btn');
 if(primary){
  const opacity=Math.max(0,Math.min(1,Number(website.primary_button_opacity??100)/100));
  primary.style.background=heroHexToRgba(website.primary_button_bg||'#b97794',opacity);
  primary.style.color=website.primary_button_text||'#ffffff';
  primary.style.borderColor=heroHexToRgba(website.primary_button_bg||'#b97794',opacity);
 }
 if(secondary){
  const opacity=Math.max(0,Math.min(1,Number(website.secondary_button_opacity??100)/100));
  secondary.style.background=heroHexToRgba(website.secondary_button_bg||'#ffffff',opacity);
  secondary.style.color=website.secondary_button_text||'#675b69';
  secondary.style.borderColor=heroHexToRgba(website.secondary_button_bg||'#ffffff',opacity);
 }
 const holder=document.getElementById('dynamic-banners');
 if(holder&&banners.banners?.length){
  holder.innerHTML=banners.banners.map(x=>'<a class="promo" href="'+(x.link_url?esc(x.link_url):'#')+'" '+(x.link_url?'target="_blank" rel="noopener"':'')+' style="width:'+Math.max(25,Math.min(100,Number(x.width_percent)||100))+'%;'+(/^\d{1,4}:\d{1,4}$/.test(String(x.aspect_ratio||''))?'aspect-ratio:'+String(x.aspect_ratio).replace(':',' / ')+';height:auto;min-height:0;':'height:'+Math.max(100,Math.min(700,Number(x.height_px)||240))+'px;min-height:'+Math.max(100,Math.min(700,Number(x.height_px)||240))+'px;')+'margin-inline:auto;position:relative;overflow:hidden;background:transparent!important;'+(x.image_url?'color:white;':'')+'">'+(x.image_url?'<img src="'+esc(x.image_url)+'" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1!important;filter:none!important;mix-blend-mode:normal!important;display:block">':'')+'<div class="promo-copy" style="--promo-text-color:'+esc(x.text_color||'#ffffff')+';--promo-outline-color:'+esc(x.text_outline_color||'#000000')+';--promo-outline-width:'+Math.max(0,Math.min(6,Number(x.text_outline_width_px)||0))+'px;position:relative;z-index:1;color:'+esc(x.text_color||'#ffffff')+'!important"><h3 style="font-size:'+Math.max(12,Math.min(48,Number(x.text_size_px)||22))+'px;color:'+esc(x.text_color||'#ffffff')+'!important;-webkit-text-fill-color:'+esc(x.text_color||'#ffffff')+'!important;-webkit-text-stroke:'+Math.max(0,Math.min(6,Number(x.text_outline_width_px)||0))+'px '+(/^#[0-9a-f]{6}$/i.test(String(x.text_outline_color||''))?x.text_outline_color:'#000000')+'!important;paint-order:stroke fill">'+esc(x.title)+'</h3><p style="font-size:'+Math.round(Math.max(12,Math.min(48,Number(x.text_size_px)||22))*.68)+'px;color:'+esc(x.text_color||'#ffffff')+'!important;-webkit-text-fill-color:'+esc(x.text_color||'#ffffff')+'!important;-webkit-text-stroke:'+Math.max(0,Math.min(6,Number(x.text_outline_width_px)||0))+'px '+(/^#[0-9a-f]{6}$/i.test(String(x.text_outline_color||''))?x.text_outline_color:'#000000')+'!important;paint-order:stroke fill">'+esc(x.subtitle||'โปรโมชั่นพิเศษจาก CREAMYU')+'</p></div><i class="fa-solid fa-arrow-up-right-from-square" style="position:relative;z-index:1"></i></a>').join('');
 }
}
async function loadAllGames(){try{const d=await api('/api/games?all=1');state.games=d.games||[];document.getElementById('game-grid').innerHTML=gameCards(state.games)}catch{notify('ไม่สามารถโหลดรายการเกมได้')}}
let gamePackageCountries=[],gamePackageRows=[],selectedGameCountryId='',gamePackageIsAgent=false;
async function openGame(id){
 try{
  const d=await api('/api/games/'+encodeURIComponent(id));
  state.selectedGame=d.game;gamePackageCountries=d.countries||[];gamePackageRows=d.packages||[];gamePackageIsAgent=!!d.is_agent;
  selectedGameCountryId=gamePackageCountries[0]?.id||'';
  showModal('<h2>'+esc(d.game.name)+'</h2><p class="modal-desc">'+esc(d.game.package_description||"เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม")+'</p><div id="game-country-tabs" class="country-tabs" role="tablist" aria-label="เลือกประเทศ"></div><div id="package-list"></div>');
  renderGamePackageCountries(d.is_agent);
 }catch(e){notify(e.message)}
}
function renderGamePackageCountries(isAgent){
 const tabs=document.getElementById('game-country-tabs'),list=document.getElementById('package-list');
 if(!tabs||!list)return;
 tabs.innerHTML=gamePackageCountries.map(c=>'<button type="button" role="tab" aria-selected="'+(c.id===selectedGameCountryId?'true':'false')+'" class="country-tab '+(c.id===selectedGameCountryId?'active':'')+'" onclick="selectGameCountry(&quot;'+esc(c.id)+'&quot;)">'+esc(c.name)+'</button>').join('');
 const packages=gamePackageRows.filter(p=>p.country_id===selectedGameCountryId);
 list.innerHTML=packages.length?packages.map(p=>{
  const iconSize=Math.max(28,Math.min(100,Number(p.icon_size_px)||46));
  const packageIcon=p.image_url&&!p.image_url.startsWith('icon:')?'<img src="'+esc(p.image_url)+'" alt="'+esc(p.name)+'" loading="lazy" style="width:'+iconSize+'px;height:'+iconSize+'px;max-width:100%;max-height:100%;object-fit:contain;border-radius:9px">':p.image_url?.startsWith('icon:')?'<i class="'+esc(p.image_url.slice(5))+'"></i>':'<i class="fa-solid fa-box"></i>';
  return '<button class="btn btn-outline package-option-card" onclick="choosePackage(&quot;'+esc(p.id)+'&quot;)"><span class="package-option-main"><span class="package-option-identity"><span class="package-option-icon" style="width:'+iconSize+'px;height:'+iconSize+'px;flex-basis:'+iconSize+'px;font-size:'+Math.round(iconSize*.48)+'px">'+packageIcon+'</span><span class="package-option-copy">'+esc(p.name)+(p.detail?'<small>'+esc(p.detail)+'</small>':'')+'</span></span><strong class="package-option-price">'+(p.is_promo&&!isAgent?'<del>'+money(p.retail_price_satang)+'</del> ':'')+money(p.price_satang||p.retail_price_satang)+'</strong></span></button>';
 }).join(''):'<div class="empty"><i class="fa-solid fa-box-open"></i><div>ตัวเลือกนี้ยังไม่มีแพ็กเกจจำหน่าย</div></div>';
}
function selectGameCountry(countryId){
 if(!gamePackageCountries.some(c=>c.id===countryId))return;
 selectedGameCountryId=countryId;
 renderGamePackageCountries(gamePackageIsAgent);
}
function updatePlayerFileLabel(input){
 const key=input.dataset.playerField,files=Array.from(input.files||[]),max=Number(input.dataset.maxFiles)||1,box=document.getElementById('player-file-count-'+key);
 if(files.length>max){notify('เลือกได้สูงสุด '+max+' '+(input.dataset.playerType==='image'?'รูป':'ไฟล์'));input.value='';if(box)box.textContent='';return}
 if(box)box.textContent=files.length?'เลือกแล้ว '+files.length+' รายการ: '+files.map(f=>f.name).join(', '):'';
}
function playerInputFieldMarkup(x){
 const key=String(x.field_key||''),id='player-field-'+key,label=esc(x.label)+(x.required?'':' <span style="color:#aaa">(ไม่บังคับ)</span>'),placeholder=esc(x.placeholder||x.label),required=x.required?'required':'';
 if(x.input_type==='image'||x.input_type==='file'){
  const max=Math.max(1,Math.min(10,Number(x.max_files)||1)),image=x.input_type==='image',accept=image?'image/png,image/jpeg,image/webp':'.pdf,.doc,.docx,.xlsx,.txt,.csv,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain,text/csv';
  return '<div class="field"><label>'+label+'</label><input class="player-file-extra" id="'+esc(id)+'" data-player-field="'+esc(key)+'" data-max-files="'+max+'" data-player-type="'+x.input_type+'" type="file" accept="'+accept+'" '+(max>1?'multiple':'')+' '+required+' onchange="updatePlayerFileLabel(this)"><span class="help">เลือกได้สูงสุด '+max+(image?' รูป':' ไฟล์')+' · '+(image?'JPG, PNG, WEBP ไม่เกิน 5 MB ต่อรูป':'PDF, DOC, DOCX, XLSX, TXT, CSV ไม่เกิน 10 MB ต่อไฟล์')+'</span>'+(placeholder?'<span class="help">'+placeholder+'</span>':'')+'<div class="help" id="player-file-count-'+esc(key)+'"></div></div>';
 }
 if(x.input_type==='dropdown'){
  const options=Array.isArray(x.options)?x.options:[],prompt=placeholder||('เลือก'+x.label),emptyOption=x.required?'<option value="" selected disabled>'+prompt+'</option>':'<option value="" selected>ไม่เลือก</option>';
  const choices=options.map(value=>'<option value="'+esc(value)+'">'+esc(value)+'</option>').join('');
  return '<div class="field"><label>'+label+'</label><select class="player-extra" id="'+esc(id)+'" data-player-field="'+esc(key)+'" '+required+'>'+emptyOption+choices+'</select></div>';
 }
 const types={text:'text',password:'password',email:'email',url:'url',number:'number'},type=types[x.input_type]||'text';
 const input='<input class="player-extra" id="'+esc(id)+'" data-player-field="'+esc(key)+'" type="'+type+'" placeholder="'+placeholder+'" '+required+' maxlength="500" '+(type==='number'?'step="any"':'')+'>';
 const control=type==='password'?'<div class="input-wrap">'+input+'<button class="eye-btn" type="button" onclick="toggleEye(&quot;'+esc(id)+'&quot;,this)"><i class="fa-regular fa-eye"></i></button></div>':input;
 return '<div class="field"><label>'+label+'</label>'+control+'</div>';
}
function updateOrderCouponPreview(basePrice){
 const select=document.getElementById('order-wheel-coupon'),option=select?.selectedOptions?.[0];
 const face=Number(option?.dataset?.discount||0),discount=select?.value?Math.min(face,Math.max(0,Number(basePrice)-1)):0;
 const discountEl=document.getElementById('order-coupon-discount'),totalEl=document.getElementById('order-final-price');
 if(discountEl)discountEl.textContent=discount>0?'-'+money(discount):money(0);
 if(totalEl)totalEl.textContent=money(Math.max(1,Number(basePrice)-discount));
}
function choosePackage(id){
 state.selectedPackage=id;
 if(!state.user){closeModal();notify('กรุณาเข้าสู่ระบบก่อนสั่งซื้อ');go('signin');return}
 const p=state.selectedGame;
 api('/api/games/'+encodeURIComponent(p.id)).then(async d=>{
  const pack=d.packages.find(x=>x.id===id);if(!pack)return;
  const fields=(d.fields||[]).filter(x=>!x.country_id||x.country_id===pack.country_id).map(playerInputFieldMarkup).join('');
  const playerIdField=Number(d.game.player_id_enabled)!==0?'<div class="field"><label>UID / ID ผู้เล่น</label><input id="player-id" maxlength="100" placeholder="กรอก UID / ID ผู้เล่น" required></div>':'';
  const price=pack.price_satang||pack.retail_price_satang;
  const promoLabel=pack.is_promo&&!d.is_agent?'<br><del style="color:#9b91a0">'+money(pack.retail_price_satang)+'</del>':'';
  let balance=0,wheel=null;
  try{balance=(await api('/api/wallet')).balance_satang||0}catch{}
  try{wheel=await api('/api/wheel')}catch{}
  const coupons=(wheel?.coupons||[]).filter(x=>x.status==='available'&&Number(x.discount_satang)>0);
  const couponField=coupons.length
   ?'<div class="field"><label><i class="fa-solid fa-ticket" style="color:#bd7eab"></i> คูปองส่วนลดของคุณ</label><select id="order-wheel-coupon" onchange="updateOrderCouponPreview('+Number(price)+')"><option value="" data-discount="0">ไม่ใช้คูปองส่วนลด</option>'+coupons.map(c=>'<option value="'+esc(c.id)+'" data-discount="'+Number(c.discount_satang)+'">'+esc(c.code)+' · ลด '+money(c.discount_satang)+' · หมดอายุ '+esc(adminThaiDate(c.expires_at))+'</option>').join('')+'</select><small class="help">คูปองใช้ได้ครั้งเดียว เมื่อสร้างคำสั่งซื้อแล้วจะเปลี่ยนเป็นใช้แล้ว</small></div>'
   :'<div class="wheel-checkout-empty"><span><i class="fa-solid fa-gift"></i> ยังไม่มีคูปองส่วนลด</span><button type="button" class="btn btn-soft btn-small" onclick="closeModal();go(\'wheel\')">ไปหมุนวงล้อ</button></div>';
  showModal('<h2>ยืนยันรายการสั่งซื้อ</h2><p class="modal-desc">'+esc(p.name)+' · '+esc(pack.name)+'</p>'+playerIdField+fields+'<div class="field"><label>หมายเหตุ (ไม่บังคับ)</label><textarea id="player-note" maxlength="300" placeholder="ข้อมูลเพิ่มเติมสำหรับแอดมิน"></textarea></div>'+couponField+'<div class="notice-box order-price-summary"><div><span>ราคาแพ็กเกจ</span><strong>'+money(price)+'</strong>'+promoLabel+'</div><div><span>ส่วนลดคูปอง</span><strong id="order-coupon-discount">'+money(0)+'</strong></div><div class="order-final-total"><span>ยอดชำระ</span><strong id="order-final-price">'+money(price)+'</strong></div><small>เครดิตคงเหลือ '+money(balance)+(d.is_agent?' · ราคาตัวแทนจำหน่าย':'')+'</small></div><div style="display:grid;gap:9px;margin-top:16px"><button class="btn btn-primary" style="width:100%" onclick="createOrder(&quot;'+esc(pack.id)+'&quot;,false)">ชำระด้วย QR พร้อมเพย์ / แนบสลิป</button><button class="btn btn-soft" style="width:100%" onclick="createOrder(&quot;'+esc(pack.id)+'&quot;,true)"><i class="fa-solid fa-wallet"></i> ใช้เครดิตในกระเป๋า</button></div>');
  const select=document.getElementById('order-wheel-coupon');if(select)select.addEventListener('change',()=>updateOrderCouponPreview(price));
 }).catch(e=>notify(e.message))
}
async function createOrder(packageId,payWithWallet){
 const playerInput=document.getElementById('player-id'),player=playerInput?.value.trim()||'',note=document.getElementById('player-note')?.value.trim()||'',playerData={},couponId=document.getElementById('order-wheel-coupon')?.value||null;
 if(playerInput?.required&&!player){notify('กรุณากรอก UID / ID ผู้เล่น');playerInput.focus();return}
 for(const input of document.querySelectorAll('.player-extra')){
  const key=input.dataset.playerField,value=input.value.trim();
  if(input.required&&!value){notify('กรุณากรอก'+(input.closest('.field')?.querySelector('label')?.textContent||'ข้อมูลผู้เล่น')+'ให้ครบ');input.focus();return}
  if(value)playerData[key]=value;
 }
 const fileInputs=Array.from(document.querySelectorAll('.player-file-extra'));
 for(const input of fileInputs){
  const key=input.dataset.playerField,files=Array.from(input.files||[]),max=Number(input.dataset.maxFiles)||1,status=document.getElementById('player-file-count-'+key);
  if(input.required&&!files.length){notify('กรุณาแนบไฟล์ให้ครบ');input.focus();return}
  if(files.length>max){notify('เลือกได้สูงสุด '+max+' '+(input.dataset.playerType==='image'?'รูป':'ไฟล์'));input.focus();return}
  if(!files.length)continue;
  const uploaded=[];
  try{
   if(status)status.textContent='กำลังอัปโหลด '+files.length+' รายการ...';
   for(const file of files){
    const form=new FormData();form.append('file',file);form.append('package_id',packageId);form.append('field_key',key);
    const result=await api('/api/player-uploads',{method:'POST',body:form});
    uploaded.push(result.id);
   }
   playerData[key]=uploaded;
   if(status)status.textContent='อัปโหลดเรียบร้อย '+uploaded.length+' รายการ';
  }catch(error){notify(error.message||'อัปโหลดไฟล์ไม่สำเร็จ');return}
 }
 const buttons=Array.from(document.querySelectorAll('#modal-content button.btn-primary,#modal-content button.btn-soft'));
 buttons.forEach(button=>button.disabled=true);
 try{
  const d=await api('/api/orders',{method:'POST',body:JSON.stringify({package_id:packageId,player_id:player,player_note:note,player_data:playerData,pay_with_wallet:!!payWithWallet,coupon_id:couponId})});
  closeModal();
  if(payWithWallet){notify('สร้างออเดอร์และชำระด้วยเครดิตแล้ว รอระบบดำเนินการเติมเกม','สั่งซื้อสำเร็จ');go('orders')}
  else await openOrderPayment(d.order.id);
 }catch(error){buttons.forEach(button=>button.disabled=false);notify(error.message)}
}
async function openOrderPayment(id){
 try{
  const [d,payment]=await Promise.all([api('/api/orders/'+encodeURIComponent(id)),getPublicPaymentSettings()]);
  const o=d.order,canSubmit=['unpaid','rejected'].includes(o.payment_status);
  const dynamicQr=payment.dynamic_promptpay_enabled&&canSubmit?'<div id="qr-area" style="text-align:center;margin:15px 0"><button class="btn btn-soft" onclick="loadOrderQR(&quot;'+esc(o.id)+'&quot;)"><i class="fa-solid fa-qrcode"></i> สร้าง QR พร้อมเพย์ตามยอด</button></div>':'';
  let paymentState='';
  if(o.payment_status==='pending_review')paymentState='<div class="notice-box">ระบบรับสลิปของคำสั่งซื้อนี้แล้ว ขณะนี้กำลังรอแอดมินตรวจสอบ ไม่ต้องส่งซ้ำ</div>';
  else if(o.payment_status==='approved')paymentState='<div class="notice-box">ชำระเงินของคำสั่งซื้อนี้ได้รับการอนุมัติแล้ว</div>';
  else if(o.payment_status==='rejected')paymentState='<div class="notice-box">สลิปก่อนหน้าไม่ผ่านการตรวจสอบ กรุณาแนบสลิปใหม่ที่ตรงกับยอดคำสั่งซื้อนี้</div>';
  const slipForm=canSubmit?'<div class="field"><label>แนบสลิปการโอนเงิน</label><input id="slip-file" type="file" accept="image/png,image/jpeg,image/webp" onchange="document.getElementById(\'order-slip-submit\').disabled=!this.files.length"><p class="help">ใช้สลิปที่ตรงกับยอด '+money(o.total_satang)+' และยังไม่เคยส่งให้รายการอื่น</p></div><div id="order-slip-feedback" class="help" role="status" style="margin:8px 0"></div><button id="order-slip-submit" class="btn btn-primary" style="width:100%" disabled onclick="uploadSlip(&quot;'+esc(o.id)+'&quot;)"><i class="fa-solid fa-cloud-arrow-up"></i> ส่งสลิปให้แอดมินตรวจสอบ</button><p class="help" style="margin-top:10px">รองรับ JPG, PNG, WEBP ขนาดไม่เกิน 5 MB</p>':paymentState;
  let requestArea='';
  if(o.refund_request_status==='pending')requestArea='<div class="notice-box">คำขอคืนเงินของออเดอร์นี้อยู่ระหว่างตรวจสอบ</div>';
  else if(o.refund_request_status==='approved')requestArea='<div class="notice-box">คำขอได้รับการอนุมัติแล้ว ขณะนี้กำลังดำเนินการคืนเงิน</div>';
  else if(o.refund_request_status==='refunded')requestArea='<div class="notice-box">คืนเงินเรียบร้อยแล้ว</div>';
  else if(o.refund_request_status==='cancelled'||o.order_status==='cancelled')requestArea='<div class="notice-box">คำสั่งซื้อนี้ถูกยกเลิกแล้ว</div>';
  else{
   if(o.refund_request_status==='rejected')requestArea='<div class="notice-box">คำขอก่อนหน้าไม่ได้รับการอนุมัติ สามารถส่งคำขอใหม่ได้</div>';
   if(o.payment_status==='approved')requestArea+='<button class="btn btn-outline" style="width:100%;margin-top:12px" onclick="requestOrderChange(&quot;'+esc(o.id)+'&quot;,&quot;refund&quot;)"><i class="fa-solid fa-money-bill-transfer"></i> ขอคืนเงิน</button>';
   else if(o.fulfillment_status==='not_started'&&['unpaid','pending_review','rejected'].includes(o.payment_status))requestArea+='<button class="btn btn-outline" style="width:100%;margin-top:12px" onclick="requestOrderChange(&quot;'+esc(o.id)+'&quot;,&quot;cancel&quot;)"><i class="fa-solid fa-ban"></i> ยกเลิกคำสั่งซื้อ</button>';
  }
  const requestNote=o.refund_admin_note?'<p class="help" style="margin-top:7px">หมายเหตุจากทีมงาน: '+esc(o.refund_admin_note)+'</p>':'';
  showModal('<h2>คำสั่งซื้อ '+esc(o.order_no)+'</h2><p class="modal-desc">'+esc(o.game_name_snapshot)+' · '+esc(o.package_name_snapshot)+'</p><div class="notice-box">'+(Number(o.discount_satang)>0?'<div style="display:flex;justify-content:space-between;gap:8px"><span>ส่วนลดคูปอง</span><strong>-'+money(o.discount_satang)+'</strong></div>':'')+'<div style="display:flex;justify-content:space-between;gap:8px"><span>ยอดชำระ</span><strong>'+money(o.total_satang)+'</strong></div><div class="help" style="margin-top:5px">สถานะ: '+esc(statusText(o.order_status))+'</div></div>'+renderPaymentMethods(payment)+dynamicQr+slipForm+requestArea+requestNote);
 }catch(e){notify(e.message)}
}
function requestOrderChange(id,action){
 const refund=action==='refund';
 showModal('<h2>'+(refund?'ขอคืนเงินคำสั่งซื้อ':'ยกเลิกคำสั่งซื้อ')+'</h2><p class="modal-desc">'+(refund?'ระบบจะส่งคำขอให้ทีมงานตรวจสอบก่อนคืนเงินผ่านช่องทางเดิม':'คำสั่งซื้อที่ยังไม่ชำระเงินและยังไม่เริ่มเติมจะถูกยกเลิกทันที')+'</p><div class="field"><label>เหตุผล</label><textarea id="order-change-reason" rows="3" maxlength="500" placeholder="'+(refund?'ระบุเหตุผลที่ต้องการขอคืนเงิน':'ระบุเหตุผลที่ต้องการยกเลิก')+'"></textarea></div><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">กลับ</button><button class="btn '+(refund?'btn-primary':'btn-danger')+'" style="flex:1" onclick="submitOrderChange(&quot;'+esc(id)+'&quot;,&quot;'+action+'&quot;)">ยืนยัน</button></div>');
}
async function submitOrderChange(id,action){
 const reason=String(document.getElementById('order-change-reason')?.value||'').trim();
 if(!reason){notify('กรุณาระบุเหตุผลก่อนส่งคำขอ');return}
 try{
  await api('/api/orders/'+encodeURIComponent(id)+'/refund-request',{method:'POST',body:JSON.stringify({action,reason})});
  closeModal();
  notify(action==='cancel'?'ยกเลิกคำสั่งซื้อเรียบร้อยแล้ว':'ส่งคำขอคืนเงินให้ทีมงานแล้ว');
  await orders();
 }catch(error){notify(error.message)}
}
async function loadOrderQR(id){try{const d=await api('/api/orders/'+encodeURIComponent(id)+'/qr',{method:'POST',body:'{}'});document.getElementById('qr-area').innerHTML='<img class="qr-image" src="data:'+esc(d.mime)+';base64,'+d.image+'" alt="PromptPay QR"><div class="help">สแกน QR เพื่อชำระเงินตามยอดที่แสดง</div>'}catch(e){notify(e.message,'ยังไม่สามารถสร้าง QR ได้')}}
async function uploadSlip(id){
 const input=document.getElementById('slip-file'),button=document.getElementById('order-slip-submit'),feedback=document.getElementById('order-slip-feedback');
 const f=input?.files?.[0];if(!f){notify('กรุณาเลือกรูปสลิปก่อน');return}
 if(button?.dataset.sending==='1')return;
 if(button){button.dataset.sending='1';button.disabled=true;button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> กำลังส่งสลิป...'}
 const finish=(message,title)=>{
  if(feedback)feedback.textContent=message;
  notify(message,title);
 };
 try{
  const fd=new FormData();fd.append('slip',f);
  await api('/api/orders/'+encodeURIComponent(id)+'/slip',{method:'POST',body:fd});
  closeModal();notify('ระบบบันทึกสลิปของออเดอร์นี้แล้ว กรุณารอแอดมินตรวจสอบ','ส่งสลิปสำเร็จ');go('orders');
 }catch(e){
  let current=null;
  try{current=(await api('/api/orders/'+encodeURIComponent(id))).order}catch{}
  if(current?.payment_status==='pending_review'){
   closeModal();notify('ตรวจพบว่าสลิปถูกบันทึกแล้ว ออเดอร์อยู่ระหว่างรอแอดมินตรวจสอบ ไม่ต้องส่งซ้ำ','ระบบรับสลิปแล้ว');go('orders');return;
  }
  const duplicate=/เคยถูกใช้ยืนยันรายการอื่น|ถูกส่งเข้าระบบแล้ว/.test(e.message||'');
  if(duplicate){
   if(input)input.value='';
   if(button)button.disabled=true;
   finish('ไฟล์นี้เคยใช้กับรายการอื่นแล้ว กรุณาเลือกสลิปฉบับใหม่ที่ตรงกับยอดออเดอร์นี้','ไม่สามารถส่งสลิปซ้ำได้');
  }else{
   if(button)button.disabled=!input?.files?.length;
   finish(e.message||'ส่งสลิปไม่สำเร็จ กรุณาลองใหม่','ส่งสลิปไม่สำเร็จ');
  }
 }finally{
  if(button){delete button.dataset.sending;if(input?.files?.length)button.disabled=false;else button.disabled=true;button.innerHTML='<i class="fa-solid fa-cloud-arrow-up"></i> ส่งสลิปให้แอดมินตรวจสอบ'}
 }
}
function statusText(s){return ({awaiting_payment:'รอชำระเงิน',pending_review:'รอตรวจสอบสลิป',paid:'ชำระเงินแล้ว',processing:'กำลังเติมเกม',completed:'เติมสำเร็จ',failed:'เติมไม่สำเร็จ',cancelled:'ยกเลิก',unpaid:'ยังไม่ชำระ',approved:'อนุมัติแล้ว',rejected:'ไม่ผ่านการตรวจสอบ'})[s]||s}
function refundRequestLabel(status,type){
 const kind=type==='cancel'?'คำขอยกเลิก':'คำขอคืนเงิน';
 if(status==='pending')return kind+' · รอตรวจสอบ';
 if(status==='approved')return 'อนุมัติแล้ว · รอดำเนินการคืนเงิน';
 if(status==='rejected')return kind+' · ไม่อนุมัติ';
 if(status==='refunded')return 'คืนเงินเรียบร้อยแล้ว';
 if(status==='cancelled')return 'ยกเลิกคำสั่งซื้อเรียบร้อยแล้ว';
 return '';
}
async function orders(){
 if(!state.user){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty">กรุณาเข้าสู่ระบบเพื่อดูประวัติคำสั่งซื้อ<br><button class="btn btn-primary" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</button></div></div></div>';return}
 try{
  const d=await api('/api/orders');
  app.innerHTML='<div class="page-shell"><div class="wrap"><div class="section-head"><div><div class="section-kicker">MY ACCOUNT</div><h2>ประวัติคำสั่งซื้อ</h2><p class="section-sub">ตรวจสอบสถานะและรายการสั่งซื้อของคุณ รวมถึงคำขอยกเลิกหรือคืนเงิน</p></div></div>'+(d.orders.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>เลขออเดอร์</th><th>รายการ</th><th>ยอดชำระ</th><th>สถานะ</th><th>วันที่</th><th></th></tr></thead><tbody>'+d.orders.map(o=>'<tr><td>'+esc(o.order_no)+'</td><td>'+esc(o.game_name_snapshot)+'<br><span style="color:#9b90a1">'+esc(o.package_name_snapshot)+'</span></td><td><strong>'+money(o.total_satang)+'</strong>'+(Number(o.discount_satang)>0?'<small class="order-discount-line">ใช้คูปอง -'+money(o.discount_satang)+'</small>':'')+'</td><td><span class="status '+(o.order_status==='completed'?'ok':o.order_status==='failed'?'bad':'pending')+'">'+esc(statusText(o.order_status))+'</span>'+(o.refund_request_status?'<div class="help" style="margin-top:5px">'+esc(refundRequestLabel(o.refund_request_status,o.refund_request_type))+'</div>':'')+'</td><td>'+new Date(o.created_at+'Z').toLocaleString('th-TH')+'</td><td><div class="order-contact-actions"><button class="btn btn-soft btn-small" onclick="contactOrderAdmin(&quot;'+esc(o.id)+'&quot;)"><i class="fa-regular fa-comments"></i> ติดต่อแอดมิน</button>'+(creamyuContactUrl?'<a class="btn btn-small btn-line-contact" href="'+esc(creamyuContactUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="ติดต่อผ่าน LINE สำหรับคำสั่งซื้อ '+esc(o.order_no)+'"><i class="fa-brands fa-line"></i> ติดต่อ LINE</a>':'')+'<button class="btn btn-outline btn-small" onclick="openOrderPayment(&quot;'+esc(o.id)+'&quot;)">รายละเอียด</button></div></td></tr>').join('')+'</tbody></table></div>':'<div class="empty"><i class="fa-solid fa-receipt"></i><div>ยังไม่มีประวัติการสั่งซื้อ</div><button class="btn btn-primary" onclick="go(&quot;home&quot;)">เลือกเกม</button></div>')+'</div></div>';
 }catch(e){notify(e.message)}
}
async function customerReviews(){
 if(!state.user){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty">กรุณาเข้าสู่ระบบเพื่อดูรายการรีวิวของคุณ<button class="btn btn-primary" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</button></div></div></div>';return}
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="section-head"><div><div class="section-kicker">MY REVIEWS</div><h2>รายการรีวิว</h2><p class="section-sub">รีวิวทั้งหมดที่คุณเคยส่งให้ CREAMYU</p></div><button class="btn btn-soft btn-small" onclick="customerReviews()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div><div id="customer-reviews-list"><div class="empty">กำลังโหลดรีวิว...</div></div></div></div>';
 try{
  const d=await api('/api/reviews'),box=document.getElementById('customer-reviews-list');if(!box)return;
  const list=d.reviews||[];
  box.innerHTML=list.length?list.map(r=>'<article class="review-card"><div class="review-card-head"><strong>'+esc(r.game_name_snapshot||'รายการสั่งซื้อ')+' · '+esc(r.package_name_snapshot||'')+'</strong><span class="review-card-meta">'+esc(r.order_no||'')+'</span></div><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px"><span class="review-card-stars" aria-label="'+Number(r.rating)+' จาก 5 ดาว">'+('★'.repeat(Number(r.rating))+'☆'.repeat(5-Number(r.rating)))+'</span><span class="review-card-meta">'+esc(new Date(r.created_at+'Z').toLocaleString('th-TH'))+'</span></div><p class="review-card-text">'+esc(r.review_text)+'</p></article>').join(''):'<div class="empty"><i class="fa-regular fa-star"></i><div>คุณยังไม่มีรายการรีวิว</div><p class="help">เมื่อส่งรีวิวคำสั่งซื้อสำเร็จ รายการจะปรากฏที่นี่</p></div>';
 }catch(error){const box=document.getElementById('customer-reviews-list');if(box)box.innerHTML='<div class="empty">ไม่สามารถโหลดรายการรีวิวได้: '+esc(error.message)+'</div>'}
}

function signIn(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><a class="brand" href="/" onclick="go(&quot;home&quot;);return false"><span class="brand-mark"><i class="fa-solid fa-gamepad"></i></span><span>CREAMYU</span></a><p>ยินดีต้อนรับกลับมา</p></div><h1>เข้าสู่ระบบ</h1><p class="auth-desc">เข้าสู่ระบบเพื่อสั่งซื้อและติดตามคำสั่งซื้อของคุณ</p><div class="google-signin-host"><div id="google-signin-button" class="google-signin-render"></div><div id="google-signin-status" class="help" role="status" aria-live="polite" style="text-align:center;margin-top:7px">กำลังโหลดบริการเข้าสู่ระบบ Google...</div></div><label class="check-line"><input id="google-consent" type="checkbox"><span>สำหรับการลงทะเบียนครั้งแรก ฉันยอมรับ <a class="text-link" onclick="go(&quot;terms&quot;)">เงื่อนไขการให้บริการ</a> และ <a class="text-link" onclick="go(&quot;privacy&quot;)">นโยบายความเป็นส่วนตัว</a></span></label><div class="divider">หรือเข้าสู่ระบบด้วยบัญชี CREAMYU</div><form id="login-form"><div class="field"><label>ชื่อผู้ใช้</label><input name="username" autocomplete="username" required placeholder="กรอกชื่อผู้ใช้"></div><div class="field"><label>รหัสผ่าน</label><div class="input-wrap"><input id="login-password" name="password" type="password" autocomplete="current-password" required placeholder="กรอกรหัสผ่าน"><button class="eye-btn" type="button" onclick="toggleEye(&quot;login-password&quot;,this)"><i class="fa-regular fa-eye"></i></button></div></div><div style="display:flex;justify-content:flex-end;margin-top:-4px;margin-bottom:8px"><a class="text-link" onclick="forgotPassword()">ลืมรหัสใช่ไหม?</a></div><button class="btn btn-primary" style="width:100%;margin-top:8px">เข้าสู่ระบบ</button></form><p class="auth-bottom">เข้าใช้ครั้งแรก? <a class="text-link" onclick="go(&quot;signup&quot;)">ลงทะเบียนเลย</a></p><div class="social-login-section"><div class="divider">หรือเข้าสู่ระบบด้วยแพลตฟอร์มอื่น</div><div id="oauth-login-grid" class="provider-social-grid"></div></div></div></div></div></div>';
 document.getElementById('login-form').onsubmit=login;setupGoogle();renderOAuthLoginButtons();resumeLoginMfa();
}
let resetAuthMethod='email';
async function resumeLoginMfa(){
 try{
  const pending=await api('/api/auth/mfa/pending');
  if(pending.active&&pending.purpose==='login')renderLoginMfaStep();
  else if(pending.active&&pending.purpose==='password_reset'){
   resetAuthMethod=pending.method||'email';
   if(pending.verified)renderPasswordResetNewPassword();
   else renderPasswordResetCodeStep();
  }
 }catch(error){}
}
function renderLoginMfaStep(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><div class="brand" style="justify-content:center"><span class="brand-mark"><i class="fa-solid fa-shield-halved"></i></span><span>CREAMYU</span></div><p>ยืนยันตัวตนเพื่อความปลอดภัย</p></div><h1>ยืนยันตัวตนสองขั้นตอน</h1><p class="auth-desc">กรอกรหัส 6 หลักจาก Duo Mobile หรือ Google Authenticator หรือใช้รหัสสำรองที่บันทึกไว้</p><form id="login-mfa-form" onsubmit="verifyLoginMfa(event)"><div class="field"><label for="login-mfa-code">รหัสยืนยัน</label><input id="login-mfa-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="24" required placeholder="รหัส 6 หลัก หรือรหัสสำรอง"></div><label class="check-line" style="margin:14px 0 18px"><input id="login-mfa-remember" type="checkbox"><span><strong style="display:block;color:#6f6578;font-weight:500">ละเว้นการกรอกรหัสยืนยันชั่วคราว (7 วัน)</strong><small style="display:block;color:#897f91;font-size:11px;line-height:1.6">จำอุปกรณ์ส่วนตัวนี้ไว้ 7 วัน เมื่อครบกำหนดหรือรีเซ็ตรหัสผ่าน ระบบจะถามรหัสอีกครั้ง</small></span></label><button class="btn btn-primary" style="width:100%">ยืนยันและเข้าสู่ระบบ</button></form><p class="auth-bottom"><a class="text-link" onclick="cancelLoginMfa()">ยกเลิกการเข้าสู่ระบบ</a></p></div></div></div></div>';
 const input=document.getElementById('login-mfa-code');input?.focus();
}
async function verifyLoginMfa(event){
 event?.preventDefault();const code=String(document.getElementById('login-mfa-code')?.value||'').trim();
 const rememberDevice=document.getElementById('login-mfa-remember')?.checked===true;
 if(!code){notify('กรุณากรอกรหัสยืนยัน');return}
 try{await api('/api/auth/mfa/verify',{method:'POST',body:JSON.stringify({code,remember_device:rememberDevice})});await refreshUser();go('home');notify('ยืนยันตัวตนสำเร็จ','เข้าสู่ระบบเรียบร้อยแล้ว')}
 catch(error){notify(error.message)}
}
async function cancelLoginMfa(){
 try{await api('/api/auth/mfa/cancel',{method:'POST',body:'{}'})}catch{}
 go('signin');
}
function forgotPassword(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><a class="brand" onclick="go(&quot;home&quot;);return false"><span class="brand-mark"><i class="fa-solid fa-gamepad"></i></span><span>CREAMYU</span></a><p>กู้คืนการเข้าถึงบัญชี</p></div><h1>ลืมรหัสผ่าน</h1><p class="auth-desc">กรอกอีเมลที่ผูกกับบัญชี CREAMYU เพื่อเริ่มยืนยันตัวตนและตั้งรหัสผ่านใหม่</p><form id="reset-email-form" onsubmit="startPasswordReset(event)"><div class="field"><label for="reset-email">อีเมลที่ผูกกับบัญชี</label><input id="reset-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="name@example.com"></div><button class="btn btn-primary" style="width:100%">ดำเนินการต่อ</button></form><p class="auth-bottom"><a class="text-link" onclick="go(&quot;signin&quot;)">กลับไปเข้าสู่ระบบ</a></p></div></div></div></div>';
 document.getElementById('reset-email')?.focus();
}
async function startPasswordReset(event){
 event.preventDefault();const email=String(new FormData(event.currentTarget).get('email')||'').trim();
 try{
  const result=await api('/api/auth/password-reset/start',{method:'POST',body:JSON.stringify({email})});
  const pending=await api('/api/auth/mfa/pending');resetAuthMethod=pending.method||'email';
  renderPasswordResetCodeStep();notify(result.message||'หากพบข้อมูลบัญชี ระบบจะส่งวิธียืนยันตัวตนไปยังช่องทางที่ลงทะเบียนไว้');
 }catch(error){notify(error.message)}
}
function renderPasswordResetCodeStep(){
 const usesAuthenticator=resetAuthMethod==='totp';
 const description=usesAuthenticator?'บัญชีนี้เปิดใช้งานการยืนยันตัวตน 2 ขั้นตอน กรุณากรอกรหัสจากแอป Authenticator หรือรหัสสำรอง':'ระบบส่งรหัส OTP ไปยังอีเมลที่ผูกกับบัญชีแล้ว กรุณาตรวจสอบอีเมลและกรอกรหัส 6 หลัก';
 const label=usesAuthenticator?'รหัสจาก Authenticator หรือรหัสสำรอง':'รหัส OTP จากอีเมล';
 const placeholder=usesAuthenticator?'กรอกรหัส Authenticator หรือรหัสสำรอง':'กรอกรหัส OTP 6 หลักจากอีเมล';
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><div class="brand" style="justify-content:center"><span class="brand-mark"><i class="fa-solid fa-shield-halved"></i></span><span>CREAMYU</span></div><p>ตรวจสอบสิทธิ์การกู้คืนบัญชี</p></div><h1>ยืนยันตัวตน</h1><p class="auth-desc">'+esc(description)+'</p><form id="reset-code-form" onsubmit="verifyPasswordResetCode(event)"><div class="field"><label for="reset-otp">'+esc(label)+'</label><input id="reset-otp" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="24" required placeholder="'+esc(placeholder)+'"></div><button class="btn btn-primary" style="width:100%">ยืนยันรหัส</button></form><p class="auth-bottom"><a class="text-link" onclick="forgotPassword()">ใช้อีเมลอื่น</a> · <a class="text-link" onclick="go(&quot;signin&quot;)">กลับไปเข้าสู่ระบบ</a></p></div></div></div></div>';
 document.getElementById('reset-otp')?.focus();
}
async function verifyPasswordResetCode(event){
 event.preventDefault();const code=String(new FormData(event.currentTarget).get('code')||'').trim();
 try{await api('/api/auth/password-reset/verify',{method:'POST',body:JSON.stringify({code})});renderPasswordResetNewPassword()}
 catch(error){notify(error.message)}
}
function checkResetPassword(){
 const password=document.getElementById('reset-new-password')?.value||'';let score=0;
 if(password.length>=8)score++;
 if(/[a-z]/.test(password)&&/[A-Z]/.test(password))score++;
 if(/[0-9]/.test(password))score++;
 if(/[^A-Za-z0-9]/.test(password))score++;
 const labels=['อ่อนมาก','อ่อน','ปานกลาง','ดี','แข็งแรง'],widths=['8%','25%','50%','75%','100%'];
 const bar=document.getElementById('reset-strength-bar'),label=document.getElementById('reset-strength-label');
 if(bar){bar.style.width=widths[score];bar.style.background=score<2?'#e77d91':score<4?'#e5b05e':'#77bd91'}
 if(label)label.textContent='ระดับความปลอดภัยของรหัสผ่าน: '+(password?labels[score]:'ยังไม่ได้กรอก');
 checkResetConfirm();
}
function checkResetConfirm(){
 const a=document.getElementById('reset-new-password')?.value||'',b=document.getElementById('reset-confirm-password')?.value||'',m=document.getElementById('reset-confirm-msg');
 if(!m)return;if(!b){m.textContent='';return}
 m.textContent=a===b?'รหัสผ่านตรงกัน':'รหัสผ่านไม่ตรงกัน';m.style.color=a===b?'#4f9b6d':'#c45b72';
}
function renderPasswordResetNewPassword(){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><div class="brand" style="justify-content:center"><span class="brand-mark"><i class="fa-solid fa-lock"></i></span><span>CREAMYU</span></div><p>ตั้งค่าความปลอดภัยบัญชี</p></div><h1>ตั้งรหัสผ่านใหม่</h1><p class="auth-desc">ตั้งรหัสผ่านใหม่เพื่อใช้เข้าสู่ระบบ CREAMYU</p><form id="reset-password-form" onsubmit="completePasswordReset(event)"><div class="field"><label for="reset-new-password">รหัสผ่านใหม่</label><div class="input-wrap"><input id="reset-new-password" type="password" autocomplete="new-password" required minlength="8" maxlength="128" oninput="checkResetPassword()" placeholder="ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร"><button class="eye-btn" type="button" onclick="toggleEye(&quot;reset-new-password&quot;,this)"><i class="fa-regular fa-eye"></i></button></div><div class="strength"><span id="reset-strength-bar"></span></div><div class="strength-label" id="reset-strength-label">ระดับความปลอดภัยของรหัสผ่าน: ยังไม่ได้กรอก</div><span class="help">ต้องมีอย่างน้อย 8 ตัวอักษร ประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข แนะนำให้เพิ่มอักขระพิเศษ</span></div><div class="field"><label for="reset-confirm-password">ยืนยันรหัสผ่านใหม่</label><div class="input-wrap"><input id="reset-confirm-password" type="password" autocomplete="new-password" required minlength="8" maxlength="128" oninput="checkResetConfirm()" placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"><button class="eye-btn" type="button" onclick="toggleEye(&quot;reset-confirm-password&quot;,this)"><i class="fa-regular fa-eye"></i></button></div><div id="reset-confirm-msg" class="match-msg"></div></div><button class="btn btn-primary" style="width:100%">บันทึกรหัสผ่านใหม่</button></form><p class="auth-bottom"><a class="text-link" onclick="go(&quot;signin&quot;)">กลับไปเข้าสู่ระบบ</a></p></div></div></div></div>';
}
async function completePasswordReset(event){
 event.preventDefault();const password=document.getElementById('reset-new-password')?.value||'',confirm=document.getElementById('reset-confirm-password')?.value||'';
 if(password.length<8||!/[a-z]/.test(password)||!/[A-Z]/.test(password)||!/[0-9]/.test(password)){notify('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข');return}
 if(password!==confirm){notify('รหัสผ่านและการยืนยันไม่ตรงกัน');return}
 try{const result=await api('/api/auth/password-reset/complete',{method:'POST',body:JSON.stringify({password,confirm})});notify(result.message||'ตั้งรหัสผ่านใหม่สำเร็จ');go('signin')}
 catch(error){notify(error.message)}
}
function signUp(adminInviteToken=''){
 const inviteMode=!!adminInviteToken;
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><a class="brand" href="/" onclick="go(&quot;home&quot;);return false"><span class="brand-mark"><i class="fa-solid fa-gamepad"></i></span><span>CREAMYU</span></a><p>'+(inviteMode?'สร้างบัญชีแอดมินตามคำเชิญ':'สร้างบัญชีเพื่อเริ่มต้นใช้งาน')+'</p></div><h1>'+(inviteMode?'ลงทะเบียนแอดมิน':'ลงทะเบียนผู้ใช้งานใหม่')+'</h1><p class="auth-desc">'+(inviteMode?'กรอกข้อมูลเพื่อเปิดใช้งานบัญชีแอดมินของ CREAMYU':'กรอกข้อมูลด้านล่างเพื่อสมัครสมาชิก CREAMYU')+'</p>'+(inviteMode?'<div id="admin-invite-status" class="notice-box" style="margin-bottom:16px">กำลังตรวจสอบลิงก์เชิญ...</div>':'')+'<form id="register-form"><div class="field"><label>ชื่อผู้ใช้</label><input name="username" required minlength="3" maxlength="24" pattern="[A-Za-z0-9_.-]+" autocomplete="username" placeholder="3–24 ตัวอักษร ภาษาอังกฤษหรือตัวเลข"><span class="help">ใช้ตัวอักษรภาษาอังกฤษ ตัวเลข จุด ขีดกลาง หรือขีดล่าง</span></div><div class="field"><label>รหัสผ่าน</label><div class="input-wrap"><input id="reg-password" name="password" type="password" required autocomplete="new-password" placeholder="ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร" oninput="checkPassword()"><button class="eye-btn" type="button" onclick="toggleEye(&quot;reg-password&quot;,this)"><i class="fa-regular fa-eye"></i></button></div><div class="strength"><span id="strength-bar"></span></div><div class="strength-label" id="strength-label">ระดับความปลอดภัยของรหัสผ่าน: ยังไม่ได้กรอก</div><span class="help">ควรมีอย่างน้อย 8 ตัวอักษร และผสมตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ ตัวเลข และอักขระพิเศษ</span></div><div class="field"><label>ยืนยันรหัสผ่าน</label><div class="input-wrap"><input id="reg-confirm" name="confirm" type="password" required autocomplete="new-password" placeholder="กรอกรหัสผ่านอีกครั้ง" oninput="checkConfirm()"><button class="eye-btn" type="button" onclick="toggleEye(&quot;reg-confirm&quot;,this)"><i class="fa-regular fa-eye"></i></button></div><div id="confirm-msg" class="match-msg"></div></div><div class="field"><label>อีเมล <span style="font-weight:400;color:#a89eac">(ไม่บังคับ)</span></label><input name="email" type="email" autocomplete="email" placeholder="name@example.com"></div><label class="check-line"><input type="checkbox" name="accept" required><span>ฉันได้อ่านและยอมรับ <a class="text-link" onclick="go(&quot;terms&quot;)">เงื่อนไขการให้บริการ</a> และ <a class="text-link" onclick="go(&quot;privacy&quot;)">นโยบายความเป็นส่วนตัว</a></span></label><button id="register-submit" class="btn btn-primary" style="width:100%">'+(inviteMode?'สร้างบัญชีแอดมิน':'สร้างบัญชี')+'</button></form><p class="auth-bottom">'+(inviteMode?'ลิงก์นี้ใช้สร้างบัญชีได้เพียงครั้งเดียว':'มีบัญชีอยู่แล้ว? <a class="text-link" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</a>')+'</p></div></div></div></div>';
 document.getElementById('register-form').onsubmit=inviteMode?(event=>registerAdminInvite(event,adminInviteToken)):register;
 if(inviteMode){
  const status=document.getElementById('admin-invite-status'),submit=document.getElementById('register-submit');
  api('/api/admin-invites/'+encodeURIComponent(adminInviteToken)+'/status').then(d=>{
   if(!d.valid){status.textContent=d.message||'ลิงก์เชิญหมดอายุหรือถูกใช้งานแล้ว';status.className='notice-box status bad';submit.disabled=true;return}
   const expiry=new Date(String(d.expires_at).replace(' ','T')+'Z');
   status.textContent='ลิงก์นี้ใช้ได้ครั้งเดียว และจะหมดอายุวันที่ '+expiry.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'long',timeStyle:'short'})+' น. กรุณาสมัครให้เสร็จก่อนเวลาที่กำหนด';
  }).catch(error=>{status.textContent=error.message||'ไม่สามารถตรวจสอบลิงก์เชิญได้';submit.disabled=true});
 }
}
async function registerAdminInvite(e,token){
 e.preventDefault();
 const f=new FormData(e.target),username=String(f.get('username')||'').trim(),password=String(f.get('password')||''),confirm=String(f.get('confirm')||''),email=String(f.get('email')||'').trim();
 if(password.length<8||!/[a-z]/.test(password)||!/[A-Z]/.test(password)||!/[0-9]/.test(password)){notify('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข');return}
 if(password!==confirm){notify('รหัสผ่านและการยืนยันไม่ตรงกัน');return}
 if(!f.get('accept')){notify('กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว');return}
 const submit=document.getElementById('register-submit');if(submit){submit.disabled=true;submit.textContent='กำลังสร้างบัญชีแอดมิน...'}
 try{
  await api('/api/admin-invites/redeem',{method:'POST',body:JSON.stringify({token,username,password,confirm,email,accept_terms:true,accept_privacy:true})});
  await refreshUser();notify('สร้างบัญชีแอดมินเรียบร้อยแล้ว','ยินดีต้อนรับสู่ CREAMYU');go('admin');
 }catch(error){notify(error.message)}finally{if(submit){submit.disabled=false;submit.textContent='สร้างบัญชีแอดมิน'}}
}
function toggleEye(id,btn){const el=document.getElementById(id);el.type=el.type==='password'?'text':'password';btn.innerHTML=el.type==='password'?'<i class="fa-regular fa-eye"></i>':'<i class="fa-regular fa-eye-slash"></i>'}
function checkPassword(){const p=document.getElementById('reg-password').value;let score=0;if(p.length>=8)score++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))score++;if(/[0-9]/.test(p))score++;if(/[^A-Za-z0-9]/.test(p))score++;const labels=['อ่อนมาก','อ่อน','ปานกลาง','ดี','แข็งแรง'];const widths=['8%','25%','50%','75%','100%'];const bar=document.getElementById('strength-bar');bar.style.width=widths[score];bar.style.background=score<2?'#e77d91':score<4?'#e5b05e':'#77bd91';document.getElementById('strength-label').textContent='ระดับความปลอดภัยของรหัสผ่าน: '+(p?labels[score]:'ยังไม่ได้กรอก');checkConfirm()}
function checkConfirm(){const a=document.getElementById('reg-password')?.value||'',b=document.getElementById('reg-confirm')?.value||'',m=document.getElementById('confirm-msg');if(!m)return;if(!b){m.textContent='';return}m.textContent=a===b?'รหัสผ่านตรงกัน':'รหัสผ่านไม่ตรงกัน';m.style.color=a===b?'#4f9b6d':'#c45b72'}
async function register(e){e.preventDefault();const f=new FormData(e.target),username=String(f.get('username')||'').trim(),password=String(f.get('password')||''),confirm=String(f.get('confirm')||''),email=String(f.get('email')||'').trim();if(password.length<8||!/[a-z]/.test(password)||!/[A-Z]/.test(password)||!/[0-9]/.test(password)){notify('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข');return}if(password!==confirm){notify('รหัสผ่านและการยืนยันไม่ตรงกัน');return}if(!f.get('accept')){notify('กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว');return}try{await api('/api/auth/register',{method:'POST',body:JSON.stringify({username,password,email,accept_terms:true,accept_privacy:true})});await refreshUser();notify('สร้างบัญชีเรียบร้อยแล้ว','ยินดีต้อนรับสู่ CREAMYU');go('home')}catch(e){notify(e.message)}}
async function login(e){
 e.preventDefault();const f=new FormData(e.target);
 try{
  const result=await api('/api/auth/login',{method:'POST',body:JSON.stringify({username:f.get('username'),password:f.get('password')})});
  if(result.requires_2fa){renderLoginMfaStep();return}
  await refreshUser();go('home');notify('เข้าสู่ระบบสำเร็จ','ยินดีต้อนรับกลับมา');
 }catch(error){notify(error.message)}
}
function setupGoogle(){
 const host=document.getElementById('google-signin-button'),status=document.getElementById('google-signin-status');
 if(!host)return;
 if(!state.config.google_client_id){if(status)status.textContent='ยังไม่ได้ตั้งค่า Google Client ID กรุณาติดต่อผู้ดูแลร้าน';return}
 let attempts=0;
 const render=()=>{
  if(!document.body.contains(host))return;
  if(window.google?.accounts?.id){
   try{
    google.accounts.id.initialize({client_id:state.config.google_client_id,callback:googleCredential,auto_select:false,cancel_on_tap_outside:true,use_fedcm_for_button:true,button_auto_select:false});
    host.innerHTML='';
    google.accounts.id.renderButton(host,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'rectangular',logo_alignment:'left',width:Math.max(180,Math.min(400,host.clientWidth||400)),locale:'th'});
    if(status)status.textContent='';
    return;
   }catch(error){
    console.error('creamyu_google_button_render_failed',error);
    if(status)status.textContent='แสดงปุ่ม Google ไม่สำเร็จ กรุณารีเฟรชหน้าแล้วลองอีกครั้ง';
    return;
   }
  }
  attempts++;
  if(attempts<30){setTimeout(render,200);return}
  if(status)status.textContent='โหลดบริการ Google ไม่สำเร็จ โปรดตรวจสอบอินเทอร์เน็ตหรือปิดตัวบล็อกสคริปต์ แล้วรีเฟรชหน้า';
 };
 render();
}
async function googleCredential(resp){
 if(!resp?.credential){notify('Google ไม่ได้ส่งข้อมูลยืนยันตัวตน กรุณาลองอีกครั้ง');return}
 if(!document.getElementById('google-consent')?.checked){notify('กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนดำเนินการด้วย Google');return}
 try{
  const result=await api('/api/auth/google',{method:'POST',body:JSON.stringify({credential:resp.credential,accept_terms:true,accept_privacy:true})});
  if(result.requires_2fa){renderLoginMfaStep();return}
  await refreshUser();go('home');notify('เข้าสู่ระบบด้วย Google สำเร็จ');
 }catch(error){notify(error.message)}
}
async function logout(){try{await api('/api/auth/logout',{method:'POST',body:'{}'})}catch{}state.user=null;updateNav();go('home');notify('ออกจากระบบแล้ว')}
async function legal(slug){try{const d=await api('/api/pages/'+slug);app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><div class="section-kicker">CREAMYU DOCUMENT</div><h1>'+esc(d.page.title)+'</h1><div class="rich-content">'+(d.page.html_content||'<p>ยังไม่มีเนื้อหา</p>')+'</div><div style="margin-top:25px"><button class="btn btn-outline" onclick="history.back()">ย้อนกลับ</button></div></div></div></div>'}catch(e){notify(e.message)}}
async function walletPage(){
 if(!state.user){go('signin');return}
 try{
  const d=await api('/api/wallet');
  app.innerHTML='<div class="page-shell"><div class="wrap"><div class="section-head"><div><div class="section-kicker">MY WALLET</div><h2>กระเป๋าเครดิต</h2><p class="section-sub">เติมเครดิตไว้ใช้ซื้อสินค้าใน CREAMYU</p></div><button class="btn btn-primary" onclick="openDepositForm()">เติมเครดิต</button></div><div class="panel-card" style="background:linear-gradient(110deg,#fff0f8,#f4efff);margin-bottom:18px"><div class="section-kicker">ยอดเครดิตคงเหลือ</div><div style="font-size:30px;font-weight:700;color:#9a64b0">'+money(d.balance_satang)+'</div><div class="help">ยอดเครดิตจะเพิ่มหลังแอดมินตรวจสอบและอนุมัติสลิป</div></div><div class="section-head"><div><h2>ประวัติธุรกรรม</h2></div></div>'+(d.transactions.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>รายการ</th><th>รายละเอียด</th><th>จำนวน</th><th>วันที่</th></tr></thead><tbody>'+d.transactions.map(t=>'<tr><td>'+({deposit:'เติมเครดิต',purchase:'ใช้เครดิตซื้อสินค้า',refund:'คืนเครดิต',admin_adjustment:'ปรับยอดโดยแอดมิน'}[t.type]||t.type)+'</td><td>'+esc(t.description)+'</td><td style="color:'+(t.type==='purchase'?'#bd6078':'#52966c')+'">'+(t.type==='purchase'?'-':'+')+money(t.amount_satang)+'</td><td>'+new Date(t.created_at+'Z').toLocaleString('th-TH')+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">ยังไม่มีธุรกรรมเครดิต</div>')+'<div class="section-head" style="margin-top:25px"><div><h2>ประวัติการเติมเครดิต</h2></div></div>'+(d.deposits.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>จำนวน</th><th>สถานะ</th><th>วันที่</th></tr></thead><tbody>'+d.deposits.map(x=>'<tr><td>'+money(x.amount_satang)+'</td><td><span class="status '+(x.status==='approved'?'ok':x.status==='rejected'?'bad':'pending')+'">'+(x.status==='approved'?'อนุมัติแล้ว':x.status==='rejected'?'ไม่อนุมัติ':'รอตรวจสอบ')+'</span></td><td>'+new Date(x.created_at+'Z').toLocaleString('th-TH')+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">ยังไม่มีประวัติการเติมเครดิต</div>')+'<div style="margin-top:22px"><button class="btn btn-soft" onclick="go(&quot;agent&quot;)"><i class="fa-solid fa-store"></i> สมัครตัวแทนจำหน่าย</button></div></div></div>';
 }catch(e){notify(e.message)}
}
function openDepositForm(){
 showModal('<h2>เติมเครดิตเข้ากระเป๋า</h2><p class="modal-desc">กรอกจำนวนเงินที่ต้องการเติม</p><div class="field"><label>จำนวนเงิน (บาท)</label><input id="deposit-amount" type="number" min="10" max="1000000" step="1" placeholder="เช่น 100"></div><div class="notice-box">ขั้นต่ำ 10 บาท · เครดิตจะเข้ากระเป๋าหลังแอดมินอนุมัติหลักฐาน</div><button class="btn btn-primary" style="width:100%;margin-top:16px" onclick="createWalletDeposit()">ดำเนินการต่อ</button>');
}
async function createWalletDeposit(){
 const amount=Number(document.getElementById('deposit-amount').value);
 if(!Number.isFinite(amount)||amount<10||amount>1000000){notify('จำนวนเงินต้องอยู่ระหว่าง 10 ถึง 1,000,000 บาท');return}
 try{const d=await api('/api/wallet/deposits',{method:'POST',body:JSON.stringify({amount_satang:Math.round(amount*100)})});await openWalletDeposit(d.deposit.id)}catch(e){notify(e.message)}
}
async function openWalletDeposit(id){
 const [payment,wallet]=await Promise.all([getPublicPaymentSettings(),api('/api/wallet')]);
 const deposit=(wallet.deposits||[]).find(x=>x.id===id);
 const canSubmit=!!deposit&&deposit.status==='pending_review'&&!deposit.has_slip;
 const dynamicQr=payment.dynamic_promptpay_enabled&&canSubmit?'<div id="wallet-qr" style="text-align:center;margin:12px 0"><button class="btn btn-soft" onclick="loadWalletQR(&quot;'+esc(id)+'&quot;)"><i class="fa-solid fa-qrcode"></i> สร้าง QR พร้อมเพย์ตามยอด</button></div>':'';
 let stateNote='';
 if(deposit?.has_slip)stateNote='<div class="notice-box">ระบบได้รับสลิปเติมเครดิตรายการนี้แล้ว ขณะนี้กำลังรอแอดมินตรวจสอบ ไม่ต้องส่งซ้ำ</div>';
 else if(deposit?.status==='approved')stateNote='<div class="notice-box">รายการเติมเครดิตนี้ได้รับการอนุมัติแล้ว</div>';
 else if(deposit?.status==='rejected')stateNote='<div class="notice-box">รายการเติมเครดิตนี้ถูกปฏิเสธ กรุณาสร้างรายการใหม่และแนบสลิปใหม่</div>';
 const slipForm=canSubmit?'<div class="field"><label>แนบสลิป</label><input id="wallet-slip" type="file" accept="image/png,image/jpeg,image/webp"></div><div id="wallet-slip-feedback" class="help" role="status"></div><button id="wallet-slip-submit" class="btn btn-primary" style="width:100%" disabled onclick="uploadWalletSlip(&quot;'+esc(id)+'&quot;)">ส่งสลิปให้แอดมินตรวจสอบ</button>':stateNote||'<div class="notice-box">ไม่พบรายการเติมเครดิตนี้ หรือรายการยังไม่พร้อมรับสลิป</div>';
 showModal('<h2>เติมเครดิต</h2><p class="modal-desc">เลือกช่องทางชำระเงิน โอนตามจำนวนที่ต้องการเติม แล้วแนบสลิป</p>'+renderPaymentMethods(payment)+dynamicQr+slipForm);
 const input=document.getElementById('wallet-slip'),button=document.getElementById('wallet-slip-submit');
 input?.addEventListener('change',()=>{if(button)button.disabled=!input.files?.length});
}
async function loadWalletQR(id){
 try{const d=await api('/api/wallet/deposits/'+encodeURIComponent(id)+'/qr',{method:'POST',body:'{}'});document.getElementById('wallet-qr').innerHTML='<img class="qr-image" src="data:'+esc(d.mime)+';base64,'+d.image+'" alt="PromptPay QR"><div class="help">ชำระตามยอดที่กรอกไว้</div>'}catch(e){notify(e.message)}
}
async function uploadWalletSlip(id){
 const input=document.getElementById('wallet-slip'),button=document.getElementById('wallet-slip-submit'),feedback=document.getElementById('wallet-slip-feedback');
 const f=input?.files?.[0];if(!f){notify('กรุณาเลือกรูปสลิปก่อน');return}
 if(button?.dataset.sending==='1')return;
 if(button){button.dataset.sending='1';button.disabled=true;button.textContent='กำลังส่งสลิป...'}
 try{
  const data=new FormData();data.append('slip',f);
  await api('/api/wallet/deposits/'+encodeURIComponent(id)+'/slip',{method:'POST',body:data});
  closeModal();notify('ระบบบันทึกสลิปเติมเครดิตแล้ว กรุณารอแอดมินตรวจสอบ','ส่งหลักฐานสำเร็จ');walletPage();
 }catch(e){
  let current=null;try{const data=await api('/api/wallet');current=(data.deposits||[]).find(x=>x.id===id)}catch{}
  if(current?.status==='pending_review' && current?.has_slip){
   closeModal();notify('ตรวจพบว่าระบบรับสลิปเติมเครดิตแล้ว ไม่ต้องส่งซ้ำ','ระบบรับสลิปแล้ว');walletPage();return;
  }
  const duplicate=/เคยถูกใช้ยืนยันรายการอื่น|ถูกส่งเข้าระบบแล้ว/.test(e.message||'');
  if(duplicate){if(input)input.value='';if(button)button.disabled=true;if(feedback)feedback.textContent='ไฟล์นี้เคยใช้กับรายการอื่นแล้ว กรุณาเลือกสลิปของรายการเติมเครดิตนี้ที่ยังไม่เคยส่ง';notify(e.message,'ไม่สามารถส่งสลิปซ้ำได้')}
  else{if(button)button.disabled=!input?.files?.length;if(feedback)feedback.textContent=e.message;notify(e.message)}
 }finally{
  if(button){delete button.dataset.sending;if(input?.files?.length)button.disabled=false;else button.disabled=true;button.textContent='ส่งสลิปให้แอดมินตรวจสอบ'}
 }
}
let agentCountdownTimer=null;
async function agentPage(){
 if(!state.user){go('signin');return}
 if(agentCountdownTimer){clearInterval(agentCountdownTimer);agentCountdownTimer=null;}
 try{
  const d=await api('/api/agent/status');
  let body='';
  if(d.status==='suspended'){
   const image=d.suspension_image_url?'<img src="'+esc(d.suspension_image_url)+'" alt="ภาพประกอบการระงับตัวแทน" style="display:block;width:100%;max-height:240px;object-fit:contain;border-radius:14px;margin:14px auto">':'';
   body='<div class="notice-box"><strong>สิทธิ์ตัวแทนจำหน่ายถูกระงับชั่วคราว</strong><p style="white-space:pre-wrap;margin:8px 0">'+esc(d.suspension_reason||'ไม่ได้ระบุเหตุผล')+'</p>'+image+'<p class="help">ระงับถึง '+esc(d.suspended_until||'')+'</p><div class="restriction-countdown"><span>เหลือเวลาอีก</span><strong id="agent-suspension-countdown">กำลังคำนวณ...</strong><small>เมื่อครบกำหนด ระบบจะคืนสิทธิ์ตัวแทนโดยอัตโนมัติ</small></div></div>';
   const until=new Date(String(d.suspended_until||'').replace(' ','T')+'Z');
   const tick=async()=>{
    const remaining=until.getTime()-Date.now(),label=document.getElementById('agent-suspension-countdown');
    if(label&&remaining>0){const sec=Math.floor(remaining/1000),days=Math.floor(sec/86400),hours=Math.floor(sec%86400/3600),mins=Math.floor(sec%3600/60),secs=sec%60;label.textContent=(days?days+' วัน ':'')+hours+' ชม. '+mins+' นาที '+secs+' วินาที';return;}
    if(label)label.textContent='กำลังคืนสิทธิ์ตัวแทน...';
    if(agentCountdownTimer){clearInterval(agentCountdownTimer);agentCountdownTimer=null;}
    await agentPage();
   };
   setTimeout(tick,0);agentCountdownTimer=setInterval(tick,1000);
  }
  else if(d.status==='revoked')body='<div class="notice-box"><strong>สิทธิ์ตัวแทนจำหน่ายถูกยกเลิก</strong><p style="white-space:pre-wrap;margin:8px 0">'+esc(d.revoked_reason||'ไม่ได้ระบุเหตุผล')+'</p>'+(d.revoked_image_url?'<img src="'+esc(d.revoked_image_url)+'" alt="ภาพประกอบ" style="display:block;width:100%;max-height:240px;object-fit:contain;border-radius:14px;margin:14px auto">':'')+'</div><p class="section-sub">หากต้องการสมัครใหม่ สามารถส่งคำขออีกครั้งได้</p><button class="btn btn-primary" onclick="applyAgent()">สมัครตัวแทนใหม่</button>';
  else if(d.status==='approved')body='<div class="notice-box">บัญชีของคุณได้รับอนุมัติเป็นตัวแทนจำหน่ายแล้ว ระบบจะแสดงราคาตัวแทนในหน้ารายการเกมโดยอัตโนมัติ</div><button class="btn btn-primary" onclick="go(&quot;home&quot;)" style="margin-top:15px">เลือกซื้อสินค้า</button>';
  else if(d.status==='pending')body='<div class="notice-box">คำขอสมัครตัวแทนของคุณอยู่ระหว่างตรวจสอบ ทีมงานจะแจ้งผลผ่านระบบ</div>';
  else body='<p class="section-sub">สมัครเพื่อรับราคาส่งและใช้เครดิตกระเป๋าสำหรับตัวแทนจำหน่าย</p><div class="field"><label>รายละเอียดเพิ่มเติม (ไม่บังคับ)</label><textarea id="agent-note" maxlength="500" placeholder="แนะนำร้านหรือช่องทางจำหน่ายของคุณ"></textarea></div><button class="btn btn-primary" onclick="applyAgent()">ส่งคำขอสมัครตัวแทน</button>';
  app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><div class="section-kicker">RESELLER PROGRAM</div><h1>ระบบตัวแทนจำหน่าย</h1>'+body+'</div></div></div>';
 }catch(e){notify(e.message)}
}
async function applyAgent(){try{await api('/api/agent/apply',{method:'POST',body:JSON.stringify({note:document.getElementById('agent-note')?.value||''})});notify('ส่งคำขอสมัครตัวแทนแล้ว');agentPage()}catch(e){notify(e.message)}}

const SOCIAL_PROVIDERS=[
 {id:"facebook",label:"Facebook",icon:"fa-brands fa-facebook-f",mark:"f"},
 {id:"discord",label:"Discord",icon:"fa-brands fa-discord",mark:""},
 {id:"line",label:"LINE",icon:"",mark:"LINE"},
 {id:"x",label:"X",icon:"fa-brands fa-x-twitter",mark:"X"},
 {id:"tiktok",label:"TikTok",icon:"fa-brands fa-tiktok",mark:""},
 {id:"steam",label:"Steam",icon:"fa-brands fa-steam",mark:""},
 {id:"roblox",label:"Roblox",icon:"",mark:"R"}
];
function providerMark(p){return '<span class="provider-mark provider-'+p.id+'">'+(p.icon?'<i class="'+p.icon+'"></i>':esc(p.mark))+'</span>'}
function renderOAuthLoginButtons(){
 const box=document.getElementById('oauth-login-grid');if(!box)return;
 const ready=state.config.oauth_providers||{};
 box.innerHTML=SOCIAL_PROVIDERS.map(p=>'<button class="provider-login-btn" type="button" '+(p.id==="facebook"?'id="oauth-provider-facebook" ':'')+(ready[p.id]?'onclick="startProviderAuth(&quot;'+p.id+'&quot;,&quot;login&quot;)"':'disabled title="ผู้ดูแลระบบยังไม่ได้ตั้งค่า '+p.label+' OAuth"')+'>'+providerMark(p)+'<span>'+p.label+'</span>'+(ready[p.id]?'':'<small>ยังไม่เปิดใช้</small>')+'</button>').join('');
 if(ready.facebook)setupFacebookLogin();
}
async function startProviderAuth(provider,flow){
 if(flow==='login'&&!document.getElementById('google-consent')?.checked){notify('กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนดำเนินการ');return}
 if(flow==='link'&&!state.user){go('signin');return}
 if(flow==='login'&&!state.config.oauth_providers?.[provider]){notify('แพลตฟอร์มนี้ยังไม่ได้ตั้งค่า กรุณาลองช่องทางอื่น');return}
 if(provider==='facebook'&&flow==='login'){startFacebookLogin();return}
 try{
  const isLiffLine=provider==='line'&&!!state.config.line_liff_id;
  const endpoint=isLiffLine?'/api/auth/providers/line/liff/start':'/api/auth/providers/'+encodeURIComponent(provider)+'/start';
  const result=await api(endpoint,{method:'POST',body:JSON.stringify({mode:flow,accept_terms:flow==='login'})});
  if(!result.url)throw new Error('ไม่สามารถเริ่มการเชื่อมต่อแพลตฟอร์มได้');
  window.location.href=result.url;
 }catch(error){notify(error.message)}
}
function renderConnectedProviders(data){
 const rows=Array.isArray(data?.accounts)?data.accounts:[];
 const byProvider=Object.fromEntries(rows.map(x=>[x.provider,x]));
 const list=[{id:'google',label:'Google',icon:'fa-brands fa-google',mark:'G'},...SOCIAL_PROVIDERS];
 const ready=data?.available||state.config.oauth_providers||{};
 return '<div class="email-link-card connected-accounts-card"><div class="section-kicker">CONNECTED ACCOUNTS</div><h2>บัญชีที่เชื่อมต่อ</h2><p class="section-sub">เชื่อมต่อบัญชีโซเชียลหรือบัญชีเกม เพื่อใช้เข้าสู่ระบบ CREAMYU</p><div class="connected-provider-list">'+list.map(p=>{
  const linked=byProvider[p.id],mark=providerMark(p.id==='google'?{id:'google',icon:p.icon,mark:'G'}:p);
  const detail=linked?(linked.display_name||linked.username||linked.provider_user_id):'ยังไม่ได้เชื่อมต่อ';
  const action=linked?'<button type="button" class="btn btn-outline btn-small" onclick="confirmUnlinkProvider(&quot;'+p.id+'&quot;,&quot;'+esc(p.label||p.id)+'&quot;)">ยกเลิกการเชื่อมต่อ</button>':p.id==='google'?'<div id="google-link-button" class="google-link-button"></div>':ready[p.id]?'<button type="button" class="btn btn-soft btn-small" onclick="startProviderAuth(&quot;'+p.id+'&quot;,&quot;link&quot;)">เชื่อมต่อ</button>':'<button class="btn btn-outline btn-small" type="button" disabled>ยังไม่ตั้งค่า</button>';
  return '<div class="connected-provider-row"><div class="connected-provider-info">'+mark+'<div><strong>'+p.label+'</strong><div class="help">'+esc(detail)+'</div></div></div><div class="connected-provider-action">'+(linked?'<span class="status ok">เชื่อมต่อแล้ว</span>':'<span class="help">ยังไม่เชื่อมต่อ</span>')+action+'</div></div>';
 }).join('')+'</div></div>';
}
function confirmUnlinkProvider(provider,label){
 showModal('<h2>ยกเลิกการเชื่อมต่อ '+esc(label)+'</h2><p class="modal-desc">บัญชี '+esc(label)+' จะไม่สามารถใช้เข้าสู่ระบบ CREAMYU ได้ จนกว่าจะเชื่อมต่ออีกครั้ง</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="unlinkProvider(&quot;'+provider+'&quot;)">ยืนยันยกเลิก</button></div>');
}
async function unlinkProvider(provider){
 try{await api('/api/account/providers/'+encodeURIComponent(provider),{method:'DELETE'});closeModal();await account();notify('ยกเลิกการเชื่อมต่อแล้ว')}
 catch(error){notify(error.message)}
}
function setupGoogleLink(){
 const host=document.getElementById('google-link-button');if(!host)return;
 let tries=0;
 const render=()=>{
  if(!document.body.contains(host))return;
  if(window.google?.accounts?.id){
   try{google.accounts.id.initialize({client_id:state.config.google_client_id,callback:googleLinkCredential,auto_select:false,cancel_on_tap_outside:true,use_fedcm_for_button:true,button_auto_select:false});host.innerHTML='';google.accounts.id.renderButton(host,{type:'standard',theme:'outline',size:'medium',text:'continue_with',shape:'rectangular',logo_alignment:'left',width:180,locale:'th'})}
   catch(error){host.textContent='โหลดปุ่ม Google ไม่สำเร็จ'}
  }else if(++tries<30)setTimeout(render,200);
 };
 render();
}
async function googleLinkCredential(resp){
 if(!resp?.credential){notify('ไม่ได้รับข้อมูลยืนยันตัวตนจาก Google');return}
 try{await api('/api/account/providers/google/link',{method:'POST',body:JSON.stringify({credential:resp.credential})});await refreshUser();await account();notify('เชื่อมต่อ Google สำเร็จ')}
 catch(error){notify(error.message)}
}

async function account(){
 if(!state.user){go('signin');return}
 state.emailOtpChallengeId=null;state.emailOtpAddress=null;
 const providerData=await api('/api/account/providers').catch(()=>({accounts:[]}));
 const emailPanel=state.user.email_verified
  ? '<div class="email-link-card"><div class="email-link-head"><div><div class="section-kicker">ACCOUNT SECURITY</div><h2>อีเมลที่ผูกกับบัญชี</h2></div><span class="status ok email-verified-badge"><span class="email-verified-icon" aria-hidden="true"><i class="fa-solid fa-check"></i></span><span class="email-verified-text">ยืนยันแล้ว</span></span></div><p class="email-address"><i class="fa-regular fa-envelope"></i> '+esc(state.user.email||'')+'</p><p class="help">อีเมลนี้ผ่านการยืนยันแล้ว ใช้สำหรับรับข้อมูลและการแจ้งเตือนจาก CREAMYU</p></div>'
  : '<div class="email-link-card"><div class="section-kicker">ACCOUNT SECURITY</div><h2>ผูกอีเมล</h2><p class="section-sub">ยืนยันอีเมลด้วยรหัส OTP ก่อนผูกเข้ากับบัญชี CREAMYU</p><div class="field"><label for="account-email">อีเมลที่ต้องการผูก</label><input id="account-email" type="email" maxlength="254" autocomplete="email" placeholder="name@example.com" value="'+esc(state.user.email||'')+'"></div>'+(state.user.email?'<p class="help">อีเมลนี้ยังไม่ได้ยืนยัน คุณสามารถยืนยันอีเมลเดิมหรือเปลี่ยนเป็นอีเมลอื่นได้</p>':'')+'<button id="send-email-otp" class="btn btn-primary" type="button" onclick="sendAccountEmailOtp()"><i class="fa-regular fa-paper-plane"></i> ส่งรหัส OTP</button><div id="email-otp-panel" class="email-otp-panel" style="display:none"><p id="email-otp-destination" class="help"></p><div class="field"><label for="account-email-otp">รหัส OTP 6 หลัก</label><input id="account-email-otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" placeholder="กรอกรหัส 6 หลัก"></div><p class="help">รหัสมีอายุ 10 นาที และกรอกผิดได้ไม่เกิน 5 ครั้ง</p><button class="btn btn-primary" type="button" onclick="verifyAccountEmailOtp()"><i class="fa-solid fa-shield-check"></i> ยืนยันและผูกอีเมล</button><button class="btn btn-outline" type="button" style="margin-left:6px" onclick="sendAccountEmailOtp()">ส่งรหัสอีกครั้ง</button></div></div>';
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><h1>บัญชีของฉัน</h1><p class="section-sub">ชื่อผู้ใช้: '+esc(state.user.username)+'</p><p class="section-sub">อีเมล: '+esc(state.user.email||'ยังไม่ได้ระบุ')+'</p><p class="section-sub">สถานะ: '+(state.user.role==='admin'?'ผู้ดูแลระบบ':'สมาชิก')+'</p>'+emailPanel+'<div id="account-mfa-panel" class="email-link-card"><div class="help">กำลังโหลดการตั้งค่าความปลอดภัย...</div></div>'+renderConnectedProviders(providerData)+'<div style="margin-top:18px"><button class="btn btn-soft" onclick="go(&quot;orders&quot;)">ประวัติคำสั่งซื้อ</button></div></div></div></div>';
 loadAccountMfa();
 setupGoogleLink();
}
async function loadAccountMfa(){
 const panel=document.getElementById('account-mfa-panel');if(!panel)return;
 try{
  const data=await api('/api/account/2fa');
  if(data.enabled){
   panel.innerHTML='<div class="email-link-head"><div><div class="section-kicker">TWO-FACTOR AUTHENTICATION</div><h2>การยืนยันตัวตนสองขั้นตอน</h2></div><span class="status ok">เปิดใช้งานแล้ว</span></div><p class="help">ทุกครั้งที่เข้าสู่ระบบใหม่ ระบบจะขอรหัสจาก Authenticator ที่คุณผูกไว้</p><p class="help">รหัสสำรองที่ยังใช้ได้: <strong>'+data.recovery_codes_remaining+'</strong> รหัส</p><button class="btn btn-outline" type="button" onclick="openDisableMfa()">ปิดใช้งาน 2FA</button>';
  }else if(!data.email_verified){
   panel.innerHTML='<div class="section-kicker">TWO-FACTOR AUTHENTICATION</div><h2>การยืนยันตัวตนสองขั้นตอน</h2><p class="help">กรุณาผูกและยืนยันอีเมลในส่วนด้านบนก่อนเปิดใช้งาน 2FA เพื่อใช้ยืนยันการตั้งค่าและกู้คืนบัญชี</p><span class="status pending">ต้องยืนยันอีเมลก่อน</span>';
  }else{
   panel.innerHTML='<div class="email-link-head"><div><div class="section-kicker">TWO-FACTOR AUTHENTICATION</div><h2>การยืนยันตัวตนสองขั้นตอน</h2></div><span class="status pending">ยังไม่ได้เปิดใช้งาน</span></div><p class="help">เพิ่มความปลอดภัยให้บัญชีด้วยรหัส 6 หลักจากแอป Authenticator รองรับทั้ง Duo Mobile และ Google Authenticator</p><button class="btn btn-primary" type="button" onclick="startMfaSetup()"><i class="fa-solid fa-shield-halved"></i> เปิดใช้งาน 2FA</button>';
  }
 }catch(error){panel.innerHTML='<div class="section-kicker">TWO-FACTOR AUTHENTICATION</div><h2>การยืนยันตัวตนสองขั้นตอน</h2><p class="help">'+esc(error.message)+'</p>'}
}
async function startMfaSetup(){
 const panel=document.getElementById('account-mfa-panel');if(!panel)return;
 try{
  await api('/api/account/2fa/setup/start',{method:'POST',body:'{}'});
  panel.innerHTML='<div class="section-kicker">ตั้งค่า TWO-FACTOR AUTHENTICATION</div><h2>ยืนยันอีเมลก่อนตั้งค่า</h2><p class="help">ส่งรหัส OTP ไปยังอีเมลที่ยืนยันไว้แล้ว กรุณากรอกรหัสเพื่อยืนยันว่าเป็นเจ้าของบัญชี</p><div class="field"><label for="mfa-setup-email-code">รหัส OTP 6 หลัก</label><input id="mfa-setup-email-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="กรอกรหัสจากอีเมล"></div><button class="btn btn-primary" onclick="verifyMfaSetupEmail()">ยืนยันอีเมลและดำเนินการต่อ</button><button class="btn btn-outline" onclick="loadAccountMfa()">ยกเลิก</button>';
 }catch(error){notify(error.message)}
}
async function verifyMfaSetupEmail(){
 const code=String(document.getElementById('mfa-setup-email-code')?.value||'').trim();
 if(!/^\d{6}$/.test(code)){notify('กรุณากรอกรหัส OTP 6 หลัก');return}
 try{
  await api('/api/account/2fa/setup/verify-email',{method:'POST',body:JSON.stringify({code})});
  const data=await api('/api/account/2fa/setup/secret',{method:'POST',body:'{}'});
  showMfaAuthenticatorSetup(data);
 }catch(error){notify(error.message)}
}
function showMfaAuthenticatorSetup(data){
 const panel=document.getElementById('account-mfa-panel');if(!panel)return;
 panel.innerHTML='<div class="section-kicker">ตั้งค่า AUTHENTICATOR</div><h2>สแกน QR Code</h2><p class="help">เปิด Duo Mobile หรือ Google Authenticator แล้วเพิ่มบัญชีโดยสแกน QR Code ด้านล่าง คุณสามารถเลือกใช้แอปใดแอปหนึ่งได้</p><div id="mfa-qr-code" class="mfa-qr-code"><span class="help">กำลังสร้าง QR Code...</span></div><div class="field"><label>หรือกรอกรหัสตั้งค่าด้วยตนเอง</label><div class="mfa-secret-row"><code id="mfa-manual-secret">'+esc(data.secret)+'</code><button class="btn btn-outline btn-small" type="button" onclick="copyMfaSecret()">คัดลอก</button></div></div><div class="field"><label for="mfa-setup-totp-code">รหัส 6 หลักจากแอป</label><input id="mfa-setup-totp-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="กรอกรหัสจาก Authenticator"></div><button class="btn btn-primary" type="button" onclick="confirmMfaSetup()">ยืนยันและเปิดใช้งาน 2FA</button><p class="help">QR Code และรหัสตั้งค่านี้จะแสดงระหว่างการตั้งค่าเท่านั้น กรุณาอย่าเปิดเผยให้ผู้อื่น</p>';
 renderMfaQr(data.otpauth_url);
}
function renderMfaQr(uri){
 const render=()=>{
  const host=document.getElementById('mfa-qr-code');if(!host)return;
  if(window.QRCode){host.innerHTML='';new window.QRCode(host,{text:uri,width:210,height:210,colorDark:'#30283a',colorLight:'#ffffff',correctLevel:window.QRCode.CorrectLevel.M});}
  else host.textContent='ไม่สามารถโหลด QR Code ได้ กรุณาใช้รหัสตั้งค่าด้วยตนเองด้านล่าง';
 };
 if(window.QRCode){render();return}
 let script=document.getElementById('mfa-qrcode-script');
 if(!script){script=document.createElement('script');script.id='mfa-qrcode-script';script.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';script.onload=render;script.onerror=render;document.head.appendChild(script)}
 else{script.addEventListener('load',render,{once:true});script.addEventListener('error',render,{once:true})}
}
async function copyMfaSecret(){
 const value=document.getElementById('mfa-manual-secret')?.textContent||'';
 try{await navigator.clipboard.writeText(value);notify('คัดลอกรหัสตั้งค่าแล้ว')}
 catch{notify('ไม่สามารถคัดลอกได้ กรุณาคัดลอกรหัสด้วยตนเอง')}
}
async function confirmMfaSetup(){
 const code=String(document.getElementById('mfa-setup-totp-code')?.value||'').trim();
 if(!/^\d{6}$/.test(code)){notify('กรุณากรอกรหัส 6 หลักจากแอป Authenticator');return}
 try{
  const data=await api('/api/account/2fa/setup/confirm',{method:'POST',body:JSON.stringify({code})});
  showMfaRecoveryCodes(data.recovery_codes||[]);
 }catch(error){notify(error.message)}
}
function showMfaRecoveryCodes(codes){
 const panel=document.getElementById('account-mfa-panel');if(!panel)return;
 const list=codes.map(code=>'<code class="mfa-recovery-code">'+esc(code)+'</code>').join('');
 panel.innerHTML='<div class="section-kicker">2FA เปิดใช้งานแล้ว</div><h2>บันทึกรหัสสำรองของคุณ</h2><p class="help">รหัสแต่ละชุดใช้ได้ครั้งเดียว ใช้เข้าสู่ระบบหรือกู้คืนบัญชีเมื่อไม่สามารถใช้แอป Authenticator ได้ ระบบจะแสดงรหัสเหล่านี้เพียงครั้งเดียว</p><div id="mfa-recovery-codes" class="mfa-recovery-grid">'+list+'</div><button class="btn btn-outline" type="button" onclick="copyMfaRecoveryCodes()">คัดลอกรหัสสำรองทั้งหมด</button><button class="btn btn-primary" type="button" style="margin-left:6px" onclick="loadAccountMfa()">บันทึกรหัสแล้ว</button>';
}
async function copyMfaRecoveryCodes(){
 const codes=Array.from(document.querySelectorAll('.mfa-recovery-code')).map(el=>el.textContent).join('\n');
 try{await navigator.clipboard.writeText(codes);notify('คัดลอกรหัสสำรองแล้ว')}
 catch{notify('ไม่สามารถคัดลอกได้ กรุณาบันทึกรหัสด้วยตนเอง')}
}
function openDisableMfa(){
 showModal('<h2>ปิดใช้งาน 2FA</h2><p class="modal-desc">กรอกรหัสจาก Authenticator หรือรหัสสำรองเพื่อยืนยันการปิดใช้งาน</p><div class="field"><label for="disable-mfa-code">รหัสยืนยัน</label><input id="disable-mfa-code" type="text" autocomplete="one-time-code" maxlength="24" placeholder="รหัส 6 หลัก หรือรหัสสำรอง"></div><button class="btn btn-danger" style="width:100%" onclick="confirmDisableMfa()">ยืนยันปิดใช้งาน</button>');
}
async function confirmDisableMfa(){
 const code=String(document.getElementById('disable-mfa-code')?.value||'').trim();
 try{await api('/api/account/2fa/disable',{method:'POST',body:JSON.stringify({code})});closeModal();await loadAccountMfa();notify('ปิดใช้งาน 2FA แล้ว')}
 catch(error){notify(error.message)}
}
async function sendAccountEmailOtp(){
 const input=document.getElementById('account-email'),button=document.getElementById('send-email-otp'),email=String(input?.value||'').trim();
 if(!email){notify('กรุณากรอกอีเมลที่ต้องการผูก');return}
 if(button){button.disabled=true;button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> กำลังส่งรหัส...'}
 try{
  const data=await api('/api/account/email/send-otp',{method:'POST',body:JSON.stringify({email})});
  state.emailOtpChallengeId=data.challenge_id;state.emailOtpAddress=data.email;
  const panel=document.getElementById('email-otp-panel'),destination=document.getElementById('email-otp-destination');
  if(panel)panel.style.display='block';
  if(destination)destination.textContent='ส่งรหัสยืนยันไปที่ '+data.email+' แล้ว กรุณาตรวจสอบกล่องจดหมายและโฟลเดอร์สแปม';
  notify('ส่งรหัส OTP ไปยังอีเมลแล้ว');
 }catch(error){notify(error.message)}
 finally{if(button){button.disabled=false;button.innerHTML='<i class="fa-regular fa-paper-plane"></i> ส่งรหัส OTP'}}
}
async function verifyAccountEmailOtp(){
 const otp=String(document.getElementById('account-email-otp')?.value||'').trim();
 if(!state.emailOtpChallengeId){notify('กรุณาขอรหัส OTP ก่อน');return}
 if(!/^[0-9]{6}$/.test(otp)){notify('กรุณากรอกรหัส OTP 6 หลัก');return}
 try{
  const data=await api('/api/account/email/verify-otp',{method:'POST',body:JSON.stringify({challenge_id:state.emailOtpChallengeId,otp})});
  state.user=data.user||state.user;state.emailOtpChallengeId=null;state.emailOtpAddress=null;updateNav();await account();notify('ยืนยันและผูกอีเมลสำเร็จ');
 }catch(error){notify(error.message)}
}
async function admin(){if(!state.user){const d=await api('/api/admin/setup-status').catch(()=>({admin_exists:true}));if(!d.admin_exists){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="auth-wrap"><div class="auth-card"><div class="auth-brand"><div class="brand" style="justify-content:center">CREAMYU ADMIN</div></div><h1>ตั้งค่าผู้ดูแลระบบคนแรก</h1><p class="auth-desc">ใช้รหัสตั้งค่าที่ได้รับจากผู้ดูแลระบบ Cloudflare เพื่อสร้างบัญชีเจ้าของร้าน</p><form id="bootstrap-form"><div class="field"><label>รหัสตั้งค่า</label><input name="key" type="password" required></div><div class="field"><label>ชื่อผู้ใช้แอดมิน</label><input name="username" required minlength="3"></div><div class="field"><label>รหัสผ่านแอดมิน</label><input name="password" type="password" required minlength="12"></div><button class="btn btn-primary" style="width:100%">สร้างบัญชีผู้ดูแลระบบ</button></form></div></div></div></div>';document.getElementById('bootstrap-form').onsubmit=bootstrapAdmin;return}app.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty">กรุณาเข้าสู่ระบบด้วยบัญชีผู้ดูแลระบบ<button class="btn btn-primary" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</button></div></div></div>';return}if(state.user.role!=='admin'){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty">บัญชีนี้ไม่มีสิทธิ์เข้าถึงระบบหลังบ้าน</div></div></div>';return}app.innerHTML='<div class="page-shell"><div class="wrap"><div class="section-head"><div><div class="section-kicker">STORE MANAGEMENT</div><h2>ระบบจัดการร้าน CREAMYU</h2><p class="section-sub">จัดการคำสั่งซื้อ เกม และข้อมูลเว็บไซต์</p></div></div><div class="admin-layout"><aside class="admin-side"><button class="active" data-tab="orders" data-permission="orders.view" onclick="adminTab(&quot;orders&quot;)"><i class="fa-solid fa-receipt"></i> จัดการออเดอร์</button><button data-tab="chat" data-permission="orders.chat.view" onclick="adminTab(&quot;chat&quot;)"><i class="fa-regular fa-comments"></i> แชทลูกค้า</button><button data-tab="refunds" data-permission="orders.refunds.view" onclick="adminTab(&quot;refunds&quot;)"><i class="fa-solid fa-money-bill-transfer"></i> ยกเลิก / คืนเงิน</button><button data-tab="wheel" data-permission="wheel.view" onclick="adminTab(&quot;wheel&quot;)"><i class="fa-solid fa-gift"></i> จัดการวงล้อโปรโมชั่น</button><button data-tab="games" data-permission="games.view" onclick="adminTab(&quot;games&quot;)"><i class="fa-solid fa-gamepad"></i> จัดการเกมและแพ็กเกจ</button><button data-tab="pages" data-permission="pages.view" onclick="adminTab(&quot;pages&quot;)"><i class="fa-solid fa-file-lines"></i> เงื่อนไข / นโยบาย</button><button data-tab="settings" data-permission="settings.view" onclick="adminTab(&quot;settings&quot;)"><i class="fa-solid fa-sliders"></i> ตั้งค่าร้านค้า</button><button data-tab="website" data-permission="website.settings.view" onclick="adminTab(&quot;website&quot;)"><i class="fa-solid fa-palette"></i> ตั้งค่าเว็บไซต์</button><button data-tab="members" data-permission="members.view" onclick="adminTab(&quot;members&quot;)"><i class="fa-solid fa-users"></i> สมาชิก</button><button data-tab="wallet" data-permission="wallet.view" onclick="adminTab(&quot;wallet&quot;)"><i class="fa-solid fa-wallet"></i> เติมเครดิต / กระเป๋า</button><button data-tab="agents" data-permission="agents.view" onclick="adminTab(&quot;agents&quot;)"><i class="fa-solid fa-store"></i> ตัวแทนจำหน่าย</button><button data-tab="appeals" data-permission="appeals.view" onclick="adminTab(&quot;appeals&quot;)"><i class="fa-solid fa-scale-balanced"></i> คำร้องโต้แย้งปลดแบน</button><button data-tab="banners" data-permission="banners.view" onclick="adminTab(&quot;banners&quot;)"><i class="fa-solid fa-images"></i> แบนเนอร์</button><button data-tab="announcements" data-permission="announcements.view" onclick="adminTab(&quot;announcements&quot;)"><i class="fa-solid fa-bullhorn"></i> จัดการประกาศ</button><button data-tab="posts" data-permission="posts.view" onclick="adminTab(&quot;posts&quot;)"><i class="fa-solid fa-comments"></i> จัดการโพสต์</button><button data-tab="reviews" data-permission="reviews.view" onclick="adminTab(&quot;reviews&quot;)"><i class="fa-solid fa-star"></i> จัดการรีวิว</button><button data-tab="reports" data-permission="reports.view" onclick="adminTab(&quot;reports&quot;)"><i class="fa-solid fa-chart-line"></i> รายงานและสถิติ</button><button data-tab="notifications" data-permission="notifications.view" onclick="adminTab(&quot;notifications&quot;)"><i class="fa-solid fa-bell"></i> แจ้งเตือน</button><button data-tab="backups" data-owner-only="true" onclick="adminTab(&quot;backups&quot;)"><i class="fa-solid fa-database"></i> สำรองข้อมูล</button><button data-tab="admins" data-owner-only="true" onclick="adminTab(&quot;admins&quot;)"><i class="fa-solid fa-user-shield"></i> จัดการแอดมิน</button></aside><div class="admin-main"><section class="admin-section" id="admin-wheel" data-permission="wheel.view"><div class="panel-head"><h2><i class="fa-solid fa-gift"></i> จัดการวงล้อโปรโมชั่น</h2><button class="btn btn-soft btn-small" onclick="loadAdminWheel()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div><p class="section-sub">ตั้งค่ากิจกรรมปีใหม่ จัดการรางวัลและเปอร์เซ็นต์ ตรวจสอบการหมุนและคูปองของลูกค้า</p><div id="admin-wheel-panel"><div class="empty">กำลังโหลดการตั้งค่าวงล้อ...</div></div></section><section class="admin-section active" id="admin-orders" data-permission="orders.view"><div class="panel-head"><h2>รายการคำสั่งซื้อ</h2><div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn btn-soft btn-small" data-admin-permission="orders.sync_24term" onclick="syncAll24Term()"><i class="fa-solid fa-arrows-rotate"></i> ตรวจสอบสถานะ 24Term</button><button class="btn btn-soft btn-small" onclick="loadAdminOrders()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div></div><div id="admin-orders-table"></div></section><section class="admin-section" id="admin-chat" data-permission="orders.chat.view"><div class="panel-head"><h2>แชทลูกค้า</h2><button class="btn btn-soft btn-small" onclick="loadAdminChatInbox()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div><p class="section-sub">รวมการสนทนาที่ลูกค้าเริ่มจากประวัติคำสั่งซื้อหรือปุ่มติดต่อแอดมินบนเว็บไซต์</p><div id="admin-chat-inbox"></div></section><section class="admin-section" id="admin-refunds" data-permission="orders.refunds.view"><div class="panel-head"><h2>คำขอยกเลิก / คืนเงิน</h2><button class="btn btn-soft btn-small" onclick="loadAdminRefunds()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div><p class="section-sub">ตรวจสอบเหตุผลและสถานะคำขอจากลูกค้า การคืนเครดิตจากกระเป๋าจะดำเนินการอัตโนมัติเมื่ออนุมัติ ส่วนการโอนคืนผ่าน PromptPay ให้กดยืนยันหลังโอนเงินจริงแล้วเท่านั้น</p><div id="admin-refunds-list"></div></section><section class="admin-section" id="admin-games" data-permission="games.view"><div class="panel-head"><h2>จัดการเกม</h2><button class="btn btn-primary btn-small" data-admin-permission="games.create" data-admin-permission="games.edit" onclick="gameEditor()">เพิ่มเกม</button></div><div id="admin-games-list"></div><div id="package-manager" style="margin-top:22px"></div></section><section class="admin-section" id="admin-pages" data-permission="pages.view"><div class="panel-head"><h2>เอกสารเว็บไซต์</h2></div><p class="section-sub">แก้ไข HTML ของเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว เนื้อหาที่บันทึกจะแสดงบนเว็บไซต์</p><div id="admin-pages-editor"></div></section><section class="admin-section" id="admin-settings" data-permission="settings.view"><div class="panel-head"><h2>ตั้งค่าร้านค้า</h2></div><div id="admin-settings-form"></div></section><section class="admin-section" id="admin-website" data-permission="website.settings.view"><div class="panel-head"><h2>ตั้งค่าเว็บไซต์</h2></div><p class="section-sub">ปรับภาพโลโก้ ภาพหลักหน้าแรก และสีปุ่ม โดยไม่เปลี่ยนปลายทางหรือการทำงานของปุ่ม</p><div id="admin-website-settings-form"></div><div id="admin-cookie-settings-form"></div></section><section class="admin-section" id="admin-members" data-permission="members.view"><div class="panel-head"><h2>จัดการสมาชิก</h2><button class="btn btn-soft btn-small" onclick="loadAdminMembers()">รีเฟรช</button></div><div id="admin-members-list"></div></section><section class="admin-section" id="admin-wallet" data-permission="wallet.view"><div class="panel-head"><h2>รายการเติมเครดิต</h2><button class="btn btn-soft btn-small" onclick="loadAdminWallet()">รีเฟรช</button></div><div id="admin-wallet-table"></div></section><section class="admin-section" id="admin-agents" data-permission="agents.view"><div class="panel-head"><h2>คำขอตัวแทนจำหน่าย</h2><button class="btn btn-soft btn-small" onclick="loadAdminAgents()">รีเฟรช</button></div><div id="admin-agents-table"></div></section><section class="admin-section" id="admin-appeals" data-permission="appeals.view"><div class="panel-head"><h2>คำร้องโต้แย้งปลดแบนบัญชี</h2><button class="btn btn-soft btn-small" onclick="loadAdminAppeals()">รีเฟรช</button></div><p class="section-sub">ตรวจสอบข้อมูลบัญชี เหตุผล และรูปภาพประกอบ ก่อนพิจารณาคำร้อง</p><div id="admin-appeals-list"></div></section><section class="admin-section" id="admin-banners" data-permission="banners.view"><div class="panel-head"><h2>แบนเนอร์</h2><button class="btn btn-primary btn-small" data-admin-permission="banners.create" data-admin-permission="banners.edit" onclick="bannerEditor()">เพิ่มแบนเนอร์</button></div><div id="admin-banners-list"></div></section><section class="admin-section" id="admin-announcements" data-permission="announcements.view"><div class="panel-head"><h2>จัดการประกาศ</h2><button class="btn btn-primary btn-small" data-admin-permission="announcements.create" onclick="announcementEditor()">เพิ่มประกาศ</button></div><p class="section-sub">เขียนประกาศ จัดรูปแบบข้อความ แนบเอกสาร และดูตัวอย่างก่อนเผยแพร่</p><div id="admin-announcements-list"></div></section><section class="admin-section" id="admin-posts" data-permission="posts.view"><div class="panel-head"><h2>จัดการโพสต์</h2><button class="btn btn-primary btn-small" data-admin-permission="posts.manage" onclick="postEditor()"><i class="fa-solid fa-plus"></i> สร้างโพสต์</button></div><p class="section-sub">เขียนข้อความ เพิ่มรูปภาพ ดูตัวอย่าง ปักหมุด จัดเก็บ และดูคอมเมนต์จากลูกค้า</p><div id="admin-posts-list"></div></section><section class="admin-section" id="admin-reviews" data-permission="reviews.view"><div class="panel-head"><h2>จัดการรีวิว</h2><button class="btn btn-soft btn-small" onclick="loadAdminReviews()"><i class="fa-solid fa-rotate"></i> รีเฟรช</button></div><p class="section-sub">แสดงรีวิวทั้งหมดจากลูกค้า รีวิวที่ส่งแล้วเป็นข้อมูลอ่านอย่างเดียว ไม่สามารถแก้ไขหรือลบได้</p><div id="admin-reviews-content"></div></section><section class="admin-section" id="admin-reports" data-permission="reports.view"><div class="panel-head"><h2>รายงานและสถิติ</h2><button class="btn btn-soft btn-small" onclick="loadAdminReports()">รีเฟรช</button></div><div class="stats" id="admin-stats" data-permission="reports.view"></div><div id="admin-reports-content"></div></section><section class="admin-section" id="admin-notifications" data-permission="notifications.view"><div class="panel-head"><h2>การแจ้งเตือน</h2><button class="btn btn-soft btn-small" onclick="loadAdminNotifications();loadNotificationCampaigns()">รีเฟรช</button></div><div class="panel-card" style="margin-bottom:16px"><h3 style="margin-top:0">ส่งการแจ้งเตือนถึงสมาชิก</h3><p class="section-sub">ส่ง Web Push และ/หรืออีเมล HTML พร้อมแนบรูปภาพและกำหนดลิงก์ปลายทางได้</p><div class="field"><label>หัวข้อแจ้งเตือน</label><input id="campaign-title" maxlength="160" placeholder="เช่น โปรโมชันพิเศษจาก CREAMYU"></div><div class="field"><label>รายละเอียด</label><textarea id="campaign-message" rows="5" maxlength="3000" placeholder="เขียนรายละเอียดการแจ้งเตือน..."></textarea></div><div class="field"><label>รูปภาพแนบ (แสดงใน Web Push และอีเมล)</label><input id="campaign-image" type="file" accept="image/png,image/jpeg,image/webp"><span class="help">รองรับ JPG, PNG และ WEBP ขนาดไม่เกิน 5 MB</span></div><div class="field"><label>ลิงก์เมื่อกดแจ้งเตือน</label><input id="campaign-link" value="/"></div><div style="display:flex;gap:18px;flex-wrap:wrap;margin:12px 0"><label class="check-line"><input type="checkbox" id="campaign-push" checked> ส่ง Web Push</label><label class="check-line"><input type="checkbox" id="campaign-email"> ส่งอีเมล</label></div><button class="btn btn-primary" data-admin-permission="notifications.send" onclick="sendAdminNotification()"><i class="fa-solid fa-paper-plane"></i> ส่งการแจ้งเตือน</button><div id="campaign-result" class="help" style="margin-top:10px"></div></div><h3>ประวัติการส่งประกาศ</h3><div id="admin-campaigns-list"></div><h3 style="margin-top:24px">การแจ้งเตือนภายในระบบแอดมิน</h3><div id="admin-notifications-list"></div></section><section class="admin-section" id="admin-backups" data-owner-only="true"><div class="panel-head"><h2>สำรองและกู้คืนข้อมูล</h2><button class="btn btn-primary btn-small" onclick="confirmCreateBackup()"><i class="fa-solid fa-cloud-arrow-down"></i> สำรองข้อมูลตอนนี้</button></div><div id="backup-runner-status" class="help" role="status" style="margin:10px 0"></div><div id="admin-backups-list"></div></section><section class="admin-section" id="admin-admins" data-owner-only="true"><div class="panel-head"><h2>จัดการแอดมิน</h2><button class="btn btn-soft btn-small" onclick="loadAdminManagement()">รีเฟรช</button></div><p class="section-sub">สร้างลิงก์เชิญแอดมินแบบใช้ได้ครั้งเดียว อายุ 24 ชั่วโมง เลือกสิทธิ์ได้ละเอียด และจัดการสิทธิ์ของแอดมินที่มีอยู่</p><div id="admin-management-content"></div></section></div></div></div></div>';Promise.resolve(loadAdminData()).then(()=>{const chatId=new URLSearchParams(location.search).get('chat');if(chatId){adminTab('chat');openAdminChatThread(chatId)}})}
async function bootstrapAdmin(e){e.preventDefault();const f=new FormData(e.target);try{await api('/api/admin/bootstrap',{method:'POST',body:JSON.stringify({key:f.get('key'),username:f.get('username'),password:f.get('password')})});await refreshUser();notify('สร้างบัญชีผู้ดูแลระบบแล้ว','ตั้งค่าสำเร็จ');go('admin')}catch(e){notify(e.message)}}

let adminAccess={is_owner:false,permissions:[]},adminManagementData={admins:[],invites:[]},lastAdminInvite=null;
const ADMIN_PERMISSION_GROUPS=[
 {title:'ภาพรวมร้านค้า',items:[['dashboard.view','ดูภาพรวมยอดขายและสถานะร้าน']]},
 {title:'คำสั่งซื้อ',items:[['orders.view','ดูรายการคำสั่งซื้อ'],['orders.view_sensitive','ดูสลิปและข้อมูลผู้เล่นที่ละเอียดอ่อน'],['orders.chat.view','ดูและติดต่อสนทนากับลูกค้า'],['orders.chat.send','เริ่มและส่งข้อความแชท'],['orders.chat.end','จบการสนทนา'],['orders.review_payment','อนุมัติหรือปฏิเสธการชำระเงิน'],['orders.fulfill','บันทึกผลการเติมเกมด้วยตนเอง'],['orders.fulfill_24term','ส่งเติมและตรวจสอบสถานะ 24Term'],['orders.delete','ลบคำสั่งซื้อที่ยังไม่ดำเนินการ'],['orders.refund','คืนเครดิตให้ลูกค้า'],['orders.refunds.view','ดูคำขอยกเลิกและคืนเงิน'],['orders.refunds.review','อนุมัติ ปฏิเสธ และยืนยันการคืนเงิน'],['orders.sync_24term','ตรวจสอบสถานะออเดอร์ 24Term ทั้งหมด']]},
 {title:'จัดการเกม',items:[['games.view','ดูรายการเกม'],['games.create','เพิ่มเกมใหม่'],['games.edit','แก้ไขข้อมูลเกม'],['games.delete','ลบเกม'],['games.packages.view','ดูแพ็กเกจ'],['games.packages.manage','เพิ่ม แก้ไข ลบ และจัดเรียงแพ็กเกจ'],['games.fields.view','ดูฟิลด์ข้อมูลผู้เล่น'],['games.fields.manage','เพิ่ม แก้ไข และลบฟิลด์ผู้เล่น'],['games.import_24term','ดึงข้อมูลเกมและแพ็กเกจจาก 24Term']]},
 {title:'เอกสารและตั้งค่าร้านค้า',items:[['pages.view','ดูเงื่อนไขและนโยบาย'],['pages.edit','แก้ไขเงื่อนไขและนโยบาย'],['settings.view','ดูการตั้งค่าร้านค้า'],['settings.edit','แก้ไขการตั้งค่าร้านค้าและช่องทางชำระเงิน'],['settings.brand','เปลี่ยนโลโก้และไอคอนแอป'],['website.settings.view','ดูเมนูตั้งค่าเว็บไซต์'],['website.settings.edit','แก้ไขโลโก้ ภาพหน้าแรก และสีปุ่ม']]},
 {title:'สมาชิกและคำร้อง',items:[['members.view','ดูข้อมูลสมาชิก'],['members.restrict','ระงับ แบน หรือคืนสิทธิ์บัญชีสมาชิก'],['members.credit','เพิ่มหรือลดเครดิตสมาชิก'],['appeals.view','ดูคำร้องโต้แย้งปลดแบน'],['appeals.review','พิจารณาและจัดการคำร้องโต้แย้ง']]},
 {title:'เครดิตและตัวแทน',items:[['wallet.view','ดูรายการเติมเครดิตและสลิป'],['wallet.review','อนุมัติหรือปฏิเสธการเติมเครดิต'],['wallet.delete','ลบรายการเติมเครดิตที่ยังไม่อนุมัติ'],['agents.view','ดูรายชื่อตัวแทนและคำขอสมัคร'],['agents.manage','อนุมัติ ปฏิเสธ ระงับ หรือยกเลิกสิทธิ์ตัวแทน']]},
 {title:'เนื้อหาเว็บไซต์',items:[['banners.view','ดูแบนเนอร์'],['banners.create','เพิ่มแบนเนอร์'],['banners.edit','แก้ไขแบนเนอร์'],['banners.delete','ลบแบนเนอร์'],['announcements.view','ดูประกาศ'],['announcements.create','สร้างประกาศ'],['announcements.edit','แก้ไขประกาศ'],['announcements.delete','ลบประกาศ'],['announcements.attachments','อัปโหลดและลบไฟล์แนบประกาศ'],['assets.upload','อัปโหลดรูปภาพประกอบในระบบ']]},
 {title:'ระบบโพสต์และความคิดเห็น',items:[['posts.view','ดูโพสต์และความคิดเห็น'],['posts.manage','สร้าง แก้ไข ปักหมุด จัดเก็บ และลบโพสต์'],['posts.moderate','ลบความคิดเห็นที่ไม่เหมาะสม'],['posts.orders.view','ดูคำสั่งซื้อส่วนตัวที่ลูกค้าแนบในคอมเมนต์']]},
 {title:'การแจ้งเตือนและรายงาน',items:[['notifications.view','ดูการแจ้งเตือนภายในแอดมินและประวัติการส่ง'],['notifications.send','ส่ง Web Push และอีเมลถึงสมาชิก'],['notifications.campaigns','ดูประวัติแคมเปญการแจ้งเตือน'],['notifications.campaigns_delete','ลบแคมเปญการแจ้งเตือน'],['reports.view','ดูรายงานและสถิติยอดขาย ออเดอร์ ต้นทุน และกำไร']]},
 {title:'ระบบรีวิว',items:[['reviews.view','ดูรีวิวทั้งหมดจากลูกค้า'],['reviews.settings','แก้ไขลิงก์รีวิว Facebook']]},
 {title:'โปรโมชั่นวงล้อ',items:[['wheel.view','ดูวงล้อ โปรโมชั่น ประวัติการสุ่ม และคูปอง'],['wheel.manage','เปิด-ปิดกิจกรรม ตั้งค่าเปอร์เซ็นต์และจัดการรางวัล/คูปอง']]},
];
function canAdmin(permission){return !!adminAccess.is_owner||adminAccess.permissions.includes(permission)}
function adminThaiDate(value){
 if(!value)return '—';
 const raw=String(value),date=new Date(raw.includes('T')?raw:raw.replace(' ','T')+'Z');
 return Number.isFinite(date.getTime())?date.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',dateStyle:'long',timeStyle:'short'}):raw;
}
function adminPermissionSelector(name,selected){
 const chosen=new Set(selected||[]);
 return '<div class="admin-permission-groups">'+ADMIN_PERMISSION_GROUPS.map(group=>'<div class="admin-permission-group"><h4>'+esc(group.title)+'</h4>'+group.items.map(item=>'<label class="admin-permission-check"><input type="checkbox" name="'+esc(name)+'" value="'+esc(item[0])+'" '+(chosen.has(item[0])?'checked':'')+'><span>'+esc(item[1])+'</span></label>').join('')+'</div>').join('')+'</div>';
}
function applyAdminPermissionControls(){
 document.querySelectorAll('[data-admin-permission]').forEach(element=>{
  const allowed=canAdmin(element.dataset.adminPermission);
  element.style.display=allowed?'':'none';
 });
}
async function loadAdminData(){
 try{
  const access=await api('/api/admin/access');
  adminAccess={is_owner:!!access.is_owner,permissions:Array.isArray(access.permissions)?access.permissions:[]};
  const buttons=[...document.querySelectorAll('.admin-side button[data-tab]')];
  buttons.forEach(button=>{
   const allowed=button.dataset.ownerOnly==='true'?adminAccess.is_owner:canAdmin(button.dataset.permission||'');
   button.style.display=allowed?'':'none';
   const section=document.getElementById('admin-'+button.dataset.tab);
   if(section)section.style.display=allowed?'':'none';
  });
  const stats=document.getElementById('admin-stats');if(stats)stats.style.display=canAdmin('reports.view')?'':'none';
  const visible=buttons.filter(button=>button.style.display!=='none');
  const current=visible.find(button=>button.dataset.tab===state.activeAdmin);
  if(current)adminTab(current.dataset.tab);
  else if(visible.length)adminTab(visible[0].dataset.tab);
  else{
   const main=document.querySelector('.admin-main');if(main)main.innerHTML='<div class="empty">บัญชีนี้ยังไม่ได้รับสิทธิ์เข้าถึงเมนูหลังบ้าน กรุณาติดต่อเจ้าของร้าน</div>';
  }
 }catch(error){
  adminAccess={is_owner:false,permissions:[]};
  document.querySelectorAll('.admin-side button,.admin-section,#admin-stats').forEach(element=>element.style.display='none');
  const main=document.querySelector('.admin-main');if(main)main.innerHTML='<div class="empty">ไม่สามารถตรวจสอบสิทธิ์การใช้งานได้ กรุณารีเฟรชหน้า</div>';
  return;
 }
 if(canAdmin('reports.view')){
  try{
   const d=await api('/api/admin/overview'),box=document.getElementById('admin-stats');
   if(box)box.innerHTML='<div class="stat"><span>ออเดอร์ทั้งหมด</span><strong>'+d.stats.total_orders+'</strong></div><div class="stat"><span>รอตรวจสอบชำระเงิน</span><strong>'+d.stats.pending_review+'</strong></div><div class="stat"><span>ยอดขายที่อนุมัติ</span><strong>'+money(d.stats.revenue_satang)+'</strong></div><div class="stat"><span>กำไรขั้นต้น</span><strong>'+money(d.stats.profit_satang)+'</strong></div><div class="stat"><span>เติมเครดิตรอตรวจสอบ</span><strong>'+d.stats.pending_deposits+'</strong></div><div class="stat"><span>คำขอตัวแทนใหม่</span><strong>'+d.stats.pending_agents+'</strong></div>';
  }catch{}
 }
 applyAdminPermissionControls();
}
async function loadAdminManagement(){
 const box=document.getElementById('admin-management-content');if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดข้อมูลแอดมิน...</div>';
 try{
  const d=await api('/api/admin/management');adminManagementData=d;
  const inviteRows=(d.invites||[]).map(inv=>{
   const labels={pending:'รอใช้ลิงก์',used:'ใช้งานแล้ว',expired:'หมดอายุ',revoked:'ยกเลิกแล้ว'};
   return '<div class="admin-management-card"><div class="admin-management-row"><div><strong>'+esc(labels[inv.status]||inv.status)+'</strong><div class="help">สร้างโดย '+esc(inv.created_by_username||'เจ้าของร้าน')+' · สร้างเมื่อ '+adminThaiDate(inv.created_at)+'</div><div class="help">หมดอายุ '+adminThaiDate(inv.expires_at)+'</div></div>'+(inv.status==='pending'?'<button class="btn btn-danger btn-small" onclick="revokeAdminInvite(&quot;'+esc(inv.id)+'&quot;)">ยกเลิกลิงก์</button>':'<span class="status">'+esc(labels[inv.status]||inv.status)+'</span>')+'</div></div>';
  }).join('');
  const adminRows=(d.admins||[]).map(a=>{
   const role=a.is_owner?'<span class="status ok">เจ้าของร้าน</span>':'<span class="status">แอดมิน</span>';
   const actions=a.is_owner?'':'<div style="display:flex;gap:7px;flex-wrap:wrap"><button class="btn btn-soft btn-small" onclick="editAdminPermissions(&quot;'+esc(a.id)+'&quot;)">แก้ไขสิทธิ์</button><button class="btn btn-danger btn-small" onclick="confirmDemoteAdmin(&quot;'+esc(a.id)+'&quot;)">ถอดสิทธิ์</button></div>';
   return '<div class="admin-management-card"><div class="admin-management-row"><div><strong>'+esc(a.username)+'</strong> '+role+'<div class="help">'+esc(a.email||'ไม่มีอีเมล')+' · เพิ่มเมื่อ '+adminThaiDate(a.created_at)+'</div><div class="admin-permission-count">'+(a.is_owner?'มีสิทธิ์สูงสุดทุกเมนู':('ได้รับสิทธิ์ '+(a.permissions||[]).length+' รายการ'))+'</div></div>'+actions+'</div></div>';
  }).join('');
  const result=lastAdminInvite?'<div class="admin-invite-result"><strong><i class="fa-solid fa-link"></i> สร้างลิงก์เชิญเรียบร้อยแล้ว</strong><p class="help">ลิงก์นี้ใช้สร้างแอดมินได้ครั้งเดียว และจะหมดอายุวันที่ '+adminThaiDate(lastAdminInvite.expires_at)+'</p><input id="admin-invite-url" readonly value="'+esc(lastAdminInvite.url)+'"><button class="btn btn-soft btn-small" onclick="copyAdminInviteLink()"><i class="fa-regular fa-copy"></i> คัดลอกลิงก์</button></div>':'';
  box.innerHTML='<div class="panel-card"><h3 style="margin:0 0 6px">สร้างลิงก์เชิญแอดมิน</h3><p class="section-sub">เลือกรายละเอียดสิทธิ์การทำงาน ระบบจะเพิ่มสิทธิ์ดูเมนูที่จำเป็นให้อัตโนมัติ</p><form id="admin-invite-form">'+adminPermissionSelector('admin-invite-permission',[])+'<button id="admin-invite-submit" class="btn btn-primary" type="submit"><i class="fa-solid fa-link"></i> สร้างลิงก์เชิญใช้ครั้งเดียว</button></form>'+result+'</div><div class="panel-card" style="margin-top:16px"><h3 style="margin:0 0 6px">แอดมินในระบบ</h3><p class="section-sub">ตรวจสอบและปรับสิทธิ์แอดมินได้ตลอดเวลา เจ้าของร้านไม่สามารถถูกถอดสิทธิ์จากเมนูนี้ได้</p>'+(adminRows||'<div class="empty">ยังไม่มีแอดมิน</div>')+'</div><div class="panel-card" style="margin-top:16px"><h3 style="margin:0 0 6px">ลิงก์เชิญย้อนหลัง</h3>'+(inviteRows||'<div class="empty">ยังไม่มีลิงก์เชิญ</div>')+'</div>';
  document.getElementById('admin-invite-form').onsubmit=createAdminInvite;
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดข้อมูลการจัดการแอดมินได้: '+esc(error.message)+'</div>'}
}
async function createAdminInvite(e){
 e.preventDefault();
 const form=e.target,permissions=[...form.querySelectorAll('input[name="admin-invite-permission"]:checked')].map(x=>x.value);
 if(!permissions.length){notify('กรุณาเลือกสิทธิ์แอดมินอย่างน้อย 1 รายการ');return}
 const submit=document.getElementById('admin-invite-submit');if(submit){submit.disabled=true;submit.textContent='กำลังสร้างลิงก์...'}
 try{
  const d=await api('/api/admin/management/invites',{method:'POST',body:JSON.stringify({permissions})});
  lastAdminInvite=d.invite;notify('สร้างลิงก์เชิญแอดมินเรียบร้อยแล้ว');await loadAdminManagement();
 }catch(error){notify(error.message)}finally{if(submit){submit.disabled=false;submit.innerHTML='<i class="fa-solid fa-link"></i> สร้างลิงก์เชิญใช้ครั้งเดียว'}}
}
async function copyAdminInviteLink(){
 const input=document.getElementById('admin-invite-url');if(!input)return;
 try{await navigator.clipboard.writeText(input.value);notify('คัดลอกลิงก์เชิญแล้ว')}catch{input.focus();input.select();document.execCommand('copy');notify('คัดลอกลิงก์เชิญแล้ว')}
}
async function copyPublicReviewsLink(){
 const url=new URL('/reviews/all',location.origin).href;
 try{
  if(!navigator.clipboard?.writeText)throw new Error('clipboard_unavailable');
  await navigator.clipboard.writeText(url);
  notify('คัดลอกลิงก์หน้ารีวิวแล้ว');
 }catch{
  const field=document.createElement('textarea');
  field.value=url;field.setAttribute('readonly','');
  field.style.position='fixed';field.style.opacity='0';field.style.pointerEvents='none';
  document.body.appendChild(field);field.select();
  let copied=false;try{copied=document.execCommand('copy')}catch{}
  field.remove();
  if(copied)notify('คัดลอกลิงก์หน้ารีวิวแล้ว');
  else notify('ไม่สามารถคัดลอกอัตโนมัติได้: '+url);
 }
}
function revokeAdminInvite(id){
 showModal('<h2>ยกเลิกลิงก์เชิญ</h2><p class="modal-desc">ลิงก์นี้จะใช้งานไม่ได้ทันที และไม่สามารถนำกลับมาใช้ซ้ำได้</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">กลับ</button><button class="btn btn-danger" style="flex:1" onclick="confirmRevokeAdminInvite(&quot;'+esc(id)+'&quot;)">ยืนยันยกเลิก</button></div>');
}
async function confirmRevokeAdminInvite(id){try{await api('/api/admin/management/invites/'+encodeURIComponent(id),{method:'DELETE'});closeModal();lastAdminInvite=null;notify('ยกเลิกลิงก์เชิญแล้ว');loadAdminManagement()}catch(error){notify(error.message)}}
function editAdminPermissions(id){
 const target=adminManagementData.admins.find(x=>x.id===id);if(!target||target.is_owner)return;
 showModal('<h2>แก้ไขสิทธิ์แอดมิน</h2><p class="modal-desc">'+esc(target.username)+' · เลือกสิทธิ์ที่ต้องการให้ใช้งาน</p><form id="admin-edit-permissions-form">'+adminPermissionSelector('admin-edit-permission',target.permissions||[])+'<button class="btn btn-primary" style="width:100%" type="submit">บันทึกสิทธิ์</button></form>');
 document.getElementById('admin-edit-permissions-form').onsubmit=async e=>{
  e.preventDefault();const permissions=[...e.target.querySelectorAll('input[name="admin-edit-permission"]:checked')].map(x=>x.value);
  if(!permissions.length){notify('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ');return}
  try{await api('/api/admin/management/admins/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({permissions})});closeModal();notify('บันทึกสิทธิ์แอดมินแล้ว');await loadAdminManagement()}catch(error){notify(error.message)}
 };
}
function confirmDemoteAdmin(id){
 const target=adminManagementData.admins.find(x=>x.id===id);if(!target||target.is_owner)return;
 showModal('<h2>ถอดสิทธิ์แอดมิน</h2><p class="modal-desc">ต้องการถอดสิทธิ์แอดมินของ <strong>'+esc(target.username)+'</strong> ใช่หรือไม่ บัญชีจะกลับเป็นสมาชิกทั่วไป และระบบจะออกจากระบบทุกอุปกรณ์ของบัญชีนี้</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="demoteAdminNow(&quot;'+esc(id)+'&quot;)">ถอดสิทธิ์แอดมิน</button></div>');
}
async function demoteAdminNow(id){try{await api('/api/admin/management/admins/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({action:'demote'})});closeModal();notify('ถอดสิทธิ์แอดมินแล้ว');await loadAdminManagement()}catch(error){notify(error.message)}}

function adminTab(tab){
 const button=[...document.querySelectorAll('.admin-side button[data-tab]')].find(x=>x.dataset.tab===tab);
 if(!button||button.style.display==='none')return;
 state.activeAdmin=tab;
 document.querySelectorAll('.admin-side button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 document.querySelectorAll('.admin-section').forEach(section=>section.classList.toggle('active',section.id==='admin-'+tab));
 if(tab==='orders')loadAdminOrders();
 if(tab==='wheel')loadAdminWheel();
 if(tab==='chat')loadAdminChatInbox();
 if(tab==='refunds')loadAdminRefunds();
 if(tab==='backups')loadAdminBackups();
 if(tab==='games')loadAdminGames();
 if(tab==='pages')loadAdminPages();
 if(tab==='settings')loadAdminSettings();
 if(tab==='website'){loadAdminWebsiteSettings();loadAdminCookieSettings();}
 if(tab==='posts')loadAdminPosts();
 if(tab==='reviews')loadAdminReviews();
 if(tab==='announcements')loadAdminAnnouncements();
 if(tab==='wallet')loadAdminWallet();
 if(tab==='agents')loadAdminAgents();
 if(tab==='appeals')loadAdminAppeals();
 if(tab==='banners')loadAdminBanners();
 if(tab==='reports')loadAdminReports();
 if(tab==='notifications'){loadAdminNotifications();loadNotificationCampaigns();}
 if(tab==='members')loadAdminMembers();
 if(tab==='admins')loadAdminManagement();
}
async function loadAdminWallet(){
 const box=document.getElementById('admin-wallet-table');if(!box)return;
 try{
  const d=await api('/api/admin/wallet/deposits');const list=d.deposits.filter(x=>x.has_slip);
  box.innerHTML=list.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>สมาชิก</th><th>จำนวนเงิน</th><th>สถานะ</th><th>วันที่</th><th>จัดการ</th></tr></thead><tbody>'+list.map(x=>{
   const canDelete=['pending_review','rejected'].includes(x.status);
   const reviewActions=x.status==='pending_review'?'<button class="btn btn-soft btn-small" data-admin-permission="wallet.view" onclick="reviewWalletSlip(&quot;'+esc(x.id)+'&quot;)">ดูสลิป</button><button class="btn btn-primary btn-small" data-admin-permission="wallet.review" onclick="reviewWalletDeposit(&quot;'+esc(x.id)+'&quot;,&quot;approve&quot;)">อนุมัติ</button><button class="btn btn-danger btn-small" data-admin-permission="wallet.review" onclick="reviewWalletDeposit(&quot;'+esc(x.id)+'&quot;,&quot;reject&quot;)">ปฏิเสธ</button>':x.status==='rejected'?'<button class="btn btn-soft btn-small" data-admin-permission="wallet.view" onclick="reviewWalletSlip(&quot;'+esc(x.id)+'&quot;)">ดูสลิป</button>':'<span class="help">บันทึกเครดิตแล้ว</span>';
   const deleteAction=canDelete?'<button class="btn btn-danger btn-small" data-admin-permission="wallet.delete" onclick="confirmDeleteWalletDeposit(&quot;'+esc(x.id)+'&quot;,&quot;'+money(x.amount_satang)+'&quot;)"><i class="fa-solid fa-trash"></i> ลบ</button>':'';
   return '<tr><td>'+esc(x.username)+'</td><td>'+money(x.amount_satang)+'</td><td><span class="status '+(x.status==='approved'?'ok':x.status==='rejected'?'bad':'pending')+'">'+(x.status==='approved'?'อนุมัติแล้ว':x.status==='rejected'?'ปฏิเสธ':'รอตรวจสอบ')+'</span></td><td>'+new Date(x.created_at+'Z').toLocaleString('th-TH')+'</td><td><div style="display:flex;gap:5px;flex-wrap:wrap">'+deleteAction+reviewActions+'</div></td></tr>';
  }).join('')+'</tbody></table></div>':'<div class="empty">ยังไม่มีรายการเติมเครดิตที่แนบสลิปแล้ว</div>';
 }catch(e){box.innerHTML='<div class="empty">ไม่สามารถโหลดรายการได้</div>'}
}
function confirmDeleteWalletDeposit(id,amount){
 showModal('<h2>ยืนยันการลบรายการเติมเครดิต</h2><p class="modal-desc">คุณกำลังจะลบรายการเติมเครดิตจำนวน <strong>'+esc(amount)+'</strong> พร้อมไฟล์สลิปและการแจ้งเตือนที่เกี่ยวข้อง</p><div class="notice-box">ลบได้เฉพาะรายการที่ยังไม่ได้อนุมัติและยังไม่ได้เพิ่มเครดิตให้สมาชิก</div><div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="deleteAdminWalletDeposit(&quot;'+esc(id)+'&quot;)">ยืนยันลบ</button></div>');
}
async function deleteAdminWalletDeposit(id){
 try{await api('/api/admin/wallet/deposits/'+encodeURIComponent(id),{method:'DELETE'});closeModal();notify('ลบรายการเติมเครดิตเรียบร้อยแล้ว');loadAdminWallet();loadAdminData()}
 catch(e){notify(e.message,'ไม่สามารถลบรายการได้')}
}
async function reviewWalletSlip(id){try{const d=await api('/api/admin/wallet/deposits/'+encodeURIComponent(id)+'/slip');showModal('<h2>หลักฐานเติมเครดิต</h2><p class="modal-desc">ยอด '+money(d.amount_satang)+'</p><img class="slip-preview" src="'+d.url+'" alt="สลิปเติมเครดิต"><div style="display:flex;gap:8px;margin-top:15px"><button class="btn btn-primary" data-admin-permission="wallet.review" onclick="reviewWalletDeposit(&quot;'+esc(id)+'&quot;,&quot;approve&quot;);closeModal()">อนุมัติและเพิ่มเครดิต</button><button class="btn btn-danger" data-admin-permission="wallet.review" onclick="reviewWalletDeposit(&quot;'+esc(id)+'&quot;,&quot;reject&quot;);closeModal()">ปฏิเสธ</button></div>')}catch(e){notify(e.message)}}
async function reviewWalletDeposit(id,action){try{await api('/api/admin/wallet/deposits/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({action})});notify(action==='approve'?'อนุมัติและเพิ่มเครดิตแล้ว':'ปฏิเสธรายการเติมเครดิตแล้ว');loadAdminWallet();loadAdminData()}catch(e){notify(e.message)}}
async function loadAdminAppeals(){const box=document.getElementById('admin-appeals-list');if(!box)return;try{const d=await api('/api/admin/ban-appeals');box.innerHTML=d.appeals.length?d.appeals.map(a=>{const platforms=(a.platforms||[]).map(p=>'<span class="status">'+esc(p.provider)+': '+esc(p.display_name||p.username||'เชื่อมต่อแล้ว')+'</span>').join(' ');return '<div class="panel-card" style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><strong>'+esc(a.username)+' · '+esc(a.account_name||a.username)+'</strong><span class="status '+(a.status==='pending'?'pending':a.status==='approved'?'ok':'bad')+'">'+(a.status==='pending'?'รอตรวจสอบ':a.status==='approved'?'อนุมัติแล้ว':'ไม่อนุมัติ')+'</span></div><div class="help" style="margin:6px 0">อีเมล: '+esc(a.email||'—')+' · '+new Date(a.created_at+'Z').toLocaleString('th-TH')+'</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">'+(platforms||'<span class="help">ไม่มีแพลตฟอร์มที่เชื่อมต่อ</span>')+'</div><div style="white-space:pre-wrap;line-height:1.8;margin:10px 0">'+esc(a.appeal_message)+'</div>'+(a.image_url?'<img src="'+esc(a.image_url)+'" alt="ภาพประกอบคำร้อง" style="display:block;width:100%;max-width:420px;max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:14px;margin:10px 0">':'')+(a.admin_note?'<div class="notice-box" style="margin:10px 0">หมายเหตุแอดมิน: '+esc(a.admin_note)+'</div>':'')+(a.status==='pending'?'<button class="btn btn-primary btn-small" onclick="reviewBanAppeal(&quot;'+esc(a.id)+'&quot;)">พิจารณาคำร้อง</button>':'')+'<button class="btn btn-danger btn-small" onclick="deleteBanAppeal(&quot;'+esc(a.id)+'&quot;)"><i class="fa-solid fa-trash"></i> ลบคำร้อง</button></div>'}).join(''):'<div class="empty">ยังไม่มีคำร้องโต้แย้งปลดแบน</div>'}catch(error){box.textContent=error.message||'ไม่สามารถโหลดคำร้องได้';}}

function deleteBanAppeal(id){
 showModal('<h2>ยืนยันการลบคำร้อง</h2><p class="modal-desc">คำร้องและรูปภาพประกอบจะถูกลบออกจากรายการแอดมิน สมาชิกจะไม่สามารถส่งคำร้องซ้ำได้</p><button class="btn btn-danger" style="width:100%" onclick="confirmDeleteBanAppeal(&quot;'+esc(id)+'&quot;)">ยืนยันลบคำร้อง</button>');
}
async function confirmDeleteBanAppeal(id){
 try{
  await api('/api/admin/ban-appeals/'+encodeURIComponent(id),{method:'DELETE'});
  closeModal();notify('ลบคำร้องแล้ว');await loadAdminAppeals();await loadAdminMembers();
 }catch(error){notify(error.message||'ไม่สามารถลบคำร้องได้');}
}
function reviewBanAppeal(id){showModal('<h2>ผลการพิจารณาคำร้อง</h2><p class="modal-desc">การอนุมัติจะปลดแบนและคืนสิทธิ์บัญชีทันที</p><div class="field"><label>หมายเหตุถึงสมาชิก (ไม่บังคับ)</label><textarea id="ban-appeal-admin-note" rows="3" maxlength="1500" placeholder="ระบุรายละเอียดการพิจารณา"></textarea></div><div style="display:flex;gap:8px"><button class="btn btn-danger" style="flex:1" onclick="saveBanAppealReview(&quot;'+esc(id)+'&quot;,&quot;rejected&quot;)">ไม่อนุมัติ</button><button class="btn btn-primary" style="flex:1" onclick="saveBanAppealReview(&quot;'+esc(id)+'&quot;,&quot;approved&quot;)">อนุมัติและปลดแบน</button></div>')}
async function saveBanAppealReview(id,status){const note=document.getElementById('ban-appeal-admin-note')?.value||'';try{await api('/api/admin/ban-appeals/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({status,admin_note:note})});closeModal();notify(status==='approved'?'อนุมัติคำร้องและปลดแบนแล้ว':'บันทึกผลการปฏิเสธคำร้องแล้ว');await loadAdminAppeals();await loadAdminMembers()}catch(error){notify(error.message||'ไม่สามารถบันทึกผลได้')}}
async function loadAdminAgents(){const box=document.getElementById('admin-agents-table');if(!box)return;try{const d=await api('/api/admin/agents');box.innerHTML=d.agents.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>ชื่อผู้ใช้</th><th>อีเมล</th><th>สถานะ</th><th>วันที่สมัคร</th><th>จัดการ</th></tr></thead><tbody>'+d.agents.map(x=>{const suspended=!!(x.agent_suspended_until&&new Date(x.agent_suspended_until.replace(' ','T')+'Z')>new Date()),status=x.agent_status==='approved'?(suspended?'ระงับถึง '+x.agent_suspended_until:'ตัวแทนใช้งานได้'):x.agent_status==='pending'?'รออนุมัติ':x.agent_revoked_reason?'ปลดจากตัวแทน':x.agent_status==='rejected'?'ไม่อนุมัติ':'ไม่ได้เป็นตัวแทน';let actions=x.agent_status==='pending'?'<button class="btn btn-primary btn-small" data-admin-permission="agents.manage" onclick="reviewAgent(&quot;'+esc(x.id)+'&quot;,&quot;approved&quot;)">อนุมัติ</button><button class="btn btn-danger btn-small" data-admin-permission="agents.manage" onclick="reviewAgent(&quot;'+esc(x.id)+'&quot;,&quot;rejected&quot;)">ปฏิเสธ</button>':x.agent_status==='approved'?(suspended?'<button class="btn btn-soft btn-small" data-admin-permission="agents.manage" onclick="restoreAgent(&quot;'+esc(x.id)+'&quot;)">คืนสิทธิ์</button>':'<button class="btn btn-soft btn-small" data-admin-permission="agents.manage" onclick="agentActionEditor(&quot;'+esc(x.id)+'&quot;,&quot;'+esc(x.username)+'&quot;)">จัดการตัวแทน</button>'):'—';return '<tr><td>'+esc(x.username)+'</td><td>'+esc(x.email||'—')+'</td><td>'+esc(status)+'</td><td>'+new Date(x.created_at+'Z').toLocaleString('th-TH')+'</td><td><div style="display:flex;gap:5px;flex-wrap:wrap">'+actions+'</div></td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">ยังไม่มีคำขอตัวแทน</div>'}catch(e){box.textContent='ไม่สามารถโหลดรายการตัวแทนได้'}}
async function reviewAgent(id,status){
 if(!["approved","rejected"].includes(status)){notify("สถานะคำขอไม่ถูกต้อง");return;}
 const buttonLabel=status==="approved"?"อนุมัติ":"ปฏิเสธ";
 try{
  await api("/api/admin/agents/"+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({status})});
  notify(status==="approved"?"อนุมัติคำขอตัวแทนจำหน่ายแล้ว":"ปฏิเสธคำขอตัวแทนจำหน่ายแล้ว");
  await loadAdminAgents();
  await loadAdminData();
 }catch(error){
  notify(error.message||"ไม่สามารถ"+buttonLabel+"คำขอตัวแทนได้");
 }
}
function agentActionEditor(id,username){showModal('<h2>จัดการตัวแทนจำหน่าย</h2><p class="modal-desc">'+esc(username)+'</p><div class="field"><label>การดำเนินการ</label><select id="agent-action" onchange="toggleAgentActionFields()"><option value="suspend">ระงับการเป็นตัวแทนชั่วคราว</option><option value="revoke">ปลดการเป็นตัวแทน</option></select></div><div class="field" id="agent-action-until-wrap"><label>ระงับถึงวันที่และเวลา</label><input id="agent-action-until" type="datetime-local"></div><div class="field"><label>เหตุผล</label><textarea id="agent-action-reason" rows="3" maxlength="1500" placeholder="ระบุเหตุผล"></textarea></div><div class="field"><label>รูปภาพประกอบ</label><input id="agent-action-image" type="file" accept="image/png,image/jpeg,image/webp"><span class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB</span></div><button class="btn btn-primary" style="width:100%" onclick="saveAgentAction(&quot;'+esc(id)+'&quot;)">ยืนยัน</button>');toggleAgentActionFields()}
function toggleAgentActionFields(){const a=document.getElementById('agent-action')?.value,u=document.getElementById('agent-action-until-wrap');if(u)u.style.display=a==='suspend'?'block':'none';}
async function saveAgentAction(id){const action=document.getElementById('agent-action').value,reason=document.getElementById('agent-action-reason').value.trim(),file=document.getElementById('agent-action-image').files[0],until=document.getElementById('agent-action-until').value;if(!reason){notify('กรุณาระบุเหตุผล');return;}if(action==='suspend'&&!until){notify('กรุณากำหนดวันและเวลาสิ้นสุด');return;}try{let imageUrl='';if(file)imageUrl=(await uploadImageFile(file)).url;const body={action,reason,image_url:imageUrl};if(action==='suspend')body.suspended_until=new Date(until).toISOString();await api('/api/admin/agents/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify(body)});closeModal();notify(action==='suspend'?'ระงับสิทธิ์ตัวแทนแล้ว':'ปลดตัวแทนจำหน่ายแล้ว');await loadAdminAgents();loadAdminData();}catch(error){notify(error.message||'จัดการตัวแทนไม่สำเร็จ');}}
async function restoreAgent(id){try{await api('/api/admin/agents/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({action:'restore'})});notify('คืนสิทธิ์ตัวแทนแล้ว');await loadAdminAgents();loadAdminData();}catch(error){notify(error.message);}}

async function loadAdminBanners(){const box=document.getElementById('admin-banners-list');if(!box)return;try{const d=await api('/api/admin/banners');box.innerHTML=d.banners.length?d.banners.map(x=>'<div class="contact-card" style="margin-bottom:9px"><div><strong>'+esc(x.title)+'</strong><div class="help">'+esc(x.subtitle)+' · '+(x.active?'แสดงอยู่':'ซ่อนอยู่')+'</div></div><div style="display:flex;gap:6px"><button class="btn btn-soft btn-small" data-admin-permission="banners.edit" onclick="bannerEditor(&quot;'+esc(x.id)+'&quot;)">แก้ไข</button><button class="btn btn-danger btn-small" data-admin-permission="banners.delete" onclick="deleteBanner(&quot;'+esc(x.id)+'&quot;)">ลบ</button></div></div>').join(''):'<div class="empty">ยังไม่มีแบนเนอร์</div>'}catch(e){box.textContent='โหลดแบนเนอร์ไม่ได้'}}
const BANNER_RATIO_PRESETS=[
 {id:'16:9',name:'วิดีโอ / แบนเนอร์กว้าง',w:1920,h:1080,group:'แนวนอน'},
 {id:'16:10',name:'จอกว้าง',w:1920,h:1200,group:'แนวนอน'},
 {id:'3:2',name:'ภาพถ่ายแนวนอน',w:1800,h:1200,group:'แนวนอน'},
 {id:'4:3',name:'มาตรฐาน',w:1600,h:1200,group:'แนวนอน'},
 {id:'5:4',name:'แนวนอนกะทัดรัด',w:1500,h:1200,group:'แนวนอน'},
 {id:'2:1',name:'พาโนรามา',w:2000,h:1000,group:'แนวนอน'},
 {id:'21:9',name:'อัลตราไวด์',w:2520,h:1080,group:'แนวนอน'},
 {id:'3:1',name:'แถบยาว',w:2400,h:800,group:'แนวนอน'},
 {id:'4:1',name:'แถบพาโนรามา',w:2400,h:600,group:'แนวนอน'},
 {id:'1:1',name:'สี่เหลี่ยมจัตุรัส',w:1200,h:1200,group:'สี่เหลี่ยม'},
 {id:'4:5',name:'โพสต์แนวตั้ง',w:1080,h:1350,group:'แนวตั้ง'},
 {id:'3:4',name:'ภาพบุคคล',w:1200,h:1600,group:'แนวตั้ง'},
 {id:'2:3',name:'โปสเตอร์',w:1200,h:1800,group:'แนวตั้ง'},
 {id:'5:7',name:'โปสเตอร์มาตรฐาน',w:1000,h:1400,group:'แนวตั้ง'},
 {id:'9:16',name:'สตอรี่ / มือถือ',w:1080,h:1920,group:'แนวตั้ง'},
 {id:'1:2',name:'แนวตั้งยาว',w:900,h:1800,group:'แนวตั้ง'},
 {id:'1:3',name:'แถบแนวตั้ง',w:800,h:2400,group:'แนวตั้ง'},
 {id:'custom',name:'กำหนดขนาดเอง',w:1600,h:900,group:'กำหนดเอง'}
];
let bannerCropState=null;
function bannerRatioPreset(id){return BANNER_RATIO_PRESETS.find(x=>x.id===id)||BANNER_RATIO_PRESETS[0]}
function bannerCropDimensions(){
 const form=document.getElementById('banner-form');if(!form)return {w:1920,h:1080};
 const id=form.elements.aspect_ratio.value,p=bannerRatioPreset(id);
 let w=p.w,h=p.h;
 if(id==='custom'){w=Number(form.elements.custom_width.value)||1600;h=Number(form.elements.custom_height.value)||900;}
 const scale=Math.min(1,2560/Math.max(w,h));return {w:Math.max(200,Math.round(w*scale)),h:Math.max(200,Math.round(h*scale))};
}
function bannerCropDraw(){
 const state=bannerCropState;if(!state?.img||!state.canvas)return;
 const dims=bannerCropDimensions(),w=dims.w,h=dims.h,canvas=state.canvas,ctx=canvas.getContext('2d');
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 const scale=Math.max(w/state.img.naturalWidth,h/state.img.naturalHeight)*(state.zoom||1);
 const drawW=state.img.naturalWidth*scale,drawH=state.img.naturalHeight*scale,maxX=Math.max(0,(drawW-w)/2),maxY=Math.max(0,(drawH-h)/2);
 state.offsetX=Math.max(-maxX,Math.min(maxX,state.offsetX||0));state.offsetY=Math.max(-maxY,Math.min(maxY,state.offsetY||0));
 const x=(w-drawW)/2+state.offsetX,y=(h-drawH)/2+state.offsetY;
 ctx.clearRect(0,0,w,h);ctx.fillStyle='#f5f1f5';ctx.fillRect(0,0,w,h);ctx.drawImage(state.img,x,y,drawW,drawH);
 const preview=document.getElementById('banner-live-image');if(preview&&!state.drag){preview.src=canvas.toDataURL('image/jpeg',.86);preview.style.display='block';}
 const label=document.getElementById('banner-crop-dimensions');if(label)label.textContent=w+' × '+h+' px';
}
function bannerCropLoadImage(source){
 const canvas=document.getElementById('banner-crop-canvas');if(!canvas)return;
 const img=new Image();img.crossOrigin='anonymous';bannerCropState={loading:true,canvas};
 img.onload=()=>{bannerCropState={img,canvas,zoom:1,offsetX:0,offsetY:0,drag:null};if(source.startsWith('blob:'))URL.revokeObjectURL(source);bannerCropDraw();const status=document.getElementById('banner-crop-status');if(status)status.textContent='ลากภาพเพื่อจัดตำแหน่ง · ใช้แถบซูมเพื่อขยาย/ย่อ';};
 img.onerror=()=>{bannerCropState=null;const status=document.getElementById('banner-crop-status');if(status)status.textContent='เปิดภาพไม่ได้ กรุณาเลือกรูปภาพใหม่';notify('ไม่สามารถเปิดภาพเพื่อครอปได้ กรุณาเลือกรูปภาพใหม่')};
 img.src=source;
}
function bannerCropBindCanvas(){
 const canvas=document.getElementById('banner-crop-canvas');if(!canvas)return;
 canvas.onpointerdown=e=>{if(!bannerCropState?.img)return;canvas.setPointerCapture(e.pointerId);bannerCropState.drag={x:e.clientX,y:e.clientY,ox:bannerCropState.offsetX,oy:bannerCropState.offsetY};canvas.style.cursor='grabbing';};
 canvas.onpointermove=e=>{const st=bannerCropState;if(!st?.drag)return;const rect=canvas.getBoundingClientRect(),sx=canvas.width/rect.width,sy=canvas.height/rect.height;st.offsetX=st.drag.ox+(e.clientX-st.drag.x)*sx;st.offsetY=st.drag.oy+(e.clientY-st.drag.y)*sy;bannerCropDraw();};
 const stop=()=>{if(bannerCropState){bannerCropState.drag=null;bannerCropDraw();}canvas.style.cursor='grab'};
 canvas.onpointerup=stop;canvas.onpointercancel=stop;canvas.onlostpointercapture=stop;
}
function bannerCropChooseFile(input){
 const file=input?.files?.[0];if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){input.value='';notify('รองรับ JPG, PNG และ WEBP ขนาดไม่เกิน 5 MB');return;}
 bannerCropLoadImage(URL.createObjectURL(file));
}
function bannerCropUpdateZoom(value){
 if(!bannerCropState)return;bannerCropState.zoom=Math.max(1,Math.min(3,Number(value)/100||1));bannerCropDraw();
 const label=document.getElementById('banner-crop-zoom-value');if(label)label.textContent=Math.round(bannerCropState.zoom*100)+'%';
}
function bannerCropUpdateRatio(){
 const form=document.getElementById('banner-form');if(!form)return;
 const custom=form.elements.aspect_ratio.value==='custom',box=document.getElementById('banner-custom-dimensions');
 if(box)box.style.display=custom?'grid':'none';
 if(bannerCropState){bannerCropState.offsetX=0;bannerCropState.offsetY=0;bannerCropState.zoom=1;const zoom=document.getElementById('banner-crop-zoom');if(zoom)zoom.value='100';const label=document.getElementById('banner-crop-zoom-value');if(label)label.textContent='100%';bannerCropDraw();}
 previewBannerSettings();
}
function bannerCropReset(){
 if(!bannerCropState)return;bannerCropState.offsetX=0;bannerCropState.offsetY=0;bannerCropState.zoom=1;
 const zoom=document.getElementById('banner-crop-zoom');if(zoom)zoom.value='100';
 const label=document.getElementById('banner-crop-zoom-value');if(label)label.textContent='100%';bannerCropDraw();
}
async function bannerCropCreateUpload(){
 const state=bannerCropState;if(!state?.img)return '';
 const blob=await new Promise(resolve=>state.canvas.toBlob(resolve,'image/jpeg',.88));
 if(!blob)throw new Error('สร้างภาพที่ครอปไม่สำเร็จ');
 if(blob.size>5*1024*1024)throw new Error('ภาพหลังครอปมีขนาดเกิน 5 MB กรุณาเลือกรูปภาพอื่น');
 const file=new File([blob],'creamyu-banner-'+Date.now()+'.jpg',{type:'image/jpeg',lastModified:Date.now()});
 const result=await uploadImageFile(file);return result.url;
}
async function bannerEditor(id){
 let x={title:'',subtitle:'',image_url:'',link_url:'',active:1,sort_order:0,width_percent:100,height_px:240,aspect_ratio:'16:9',overlay_opacity:1,text_size_px:22,text_color:'#ffffff',text_outline_color:'#000000',text_outline_width_px:0};
 if(id)x=(await api('/api/admin/banners')).banners.find(y=>y.id===id)||x;
 const savedRatio=String(x.aspect_ratio||'16:9'),selectedRatio=BANNER_RATIO_PRESETS.some(p=>p.id===savedRatio)?savedRatio:'custom',savedCustomParts=/^\d{1,4}:\d{1,4}$/.test(savedRatio)?savedRatio.split(':').map(Number):[1600,900];
 const ratioOptions=['แนวนอน','สี่เหลี่ยม','แนวตั้ง','กำหนดเอง'].map(group=>'<optgroup label="'+group+'">'+BANNER_RATIO_PRESETS.filter(p=>p.group===group).map(p=>'<option value="'+p.id+'" '+(p.id===selectedRatio?'selected':'')+'>'+p.id+' · '+p.name+(p.id==='custom'?'':' ('+p.w+'×'+p.h+')')+'</option>').join('')+'</optgroup>').join('');
 const html='<h2>'+(id?'แก้ไขแบนเนอร์':'เพิ่มแบนเนอร์')+'</h2><form id="banner-form">'+
 '<div class="field"><label>หัวข้อ</label><input name="title" required maxlength="100" value="'+esc(x.title)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>ข้อความรอง</label><input name="subtitle" maxlength="200" value="'+esc(x.subtitle)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>1. เลือกเทมเพลตอัตราส่วนภาพ</label><select name="aspect_ratio" onchange="bannerCropUpdateRatio()">'+ratioOptions+'</select><span class="help">เลือกขนาดให้เหมาะกับตำแหน่งแบนเนอร์ ภาพจะถูกครอปให้ตรงอัตราส่วนโดยไม่บิดเบี้ยว</span></div>'+
 '<div id="banner-custom-dimensions" style="display:'+(selectedRatio==='custom'?'grid':'none')+';grid-template-columns:1fr 1fr;gap:10px"><div class="field"><label>ความกว้าง (px)</label><input name="custom_width" type="number" min="200" max="4096" value="1600" oninput="bannerCropUpdateRatio()"></div><div class="field"><label>ความสูง (px)</label><input name="custom_height" type="number" min="200" max="4096" value="900" oninput="bannerCropUpdateRatio()"></div></div>'+
 '<div class="field"><label>2. อัปโหลดภาพ</label><input id="banner-image-file" name="image_file" type="file" accept="image/jpeg,image/png,image/webp" onchange="bannerCropChooseFile(this)"><span class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB · ภาพจะถูกครอปและบันทึกตามขนาดที่เลือก</span></div>'+
 '<div class="field"><label>3. จัดตำแหน่งและครอปภาพ</label><div id="banner-crop-status" class="help">เลือกรูปภาพเพื่อเริ่มครอป หรือปรับภาพเดิมได้ทันที</div><div class="banner-crop-stage"><canvas id="banner-crop-canvas" width="1920" height="1080" aria-label="พื้นที่ครอปภาพแบนเนอร์"></canvas></div><div class="banner-crop-tools"><label>ซูม <strong id="banner-crop-zoom-value">100%</strong></label><input id="banner-crop-zoom" type="range" min="100" max="300" step="1" value="100" oninput="bannerCropUpdateZoom(this.value)"><button type="button" class="btn btn-soft btn-small" onclick="bannerCropReset()">จัดตำแหน่งใหม่</button><span id="banner-crop-dimensions" class="help"></span></div></div>'+
 '<div class="field"><label>ความกว้างแบนเนอร์ในหน้าเว็บ <strong id="banner-width-value">'+Number(x.width_percent||100)+'%</strong></label><input name="width_percent" type="range" min="25" max="100" value="'+Number(x.width_percent||100)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>ความชัดของภาพ <strong id="banner-opacity-value">'+Math.round(Number(x.overlay_opacity??1)*100)+'%</strong></label><input name="overlay_opacity" type="range" min="0" max="100" value="'+Math.round(Number(x.overlay_opacity??1)*100)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>ขนาดข้อความ <strong id="banner-text-size-value">'+Number(x.text_size_px||22)+' px</strong></label><input name="text_size_px" type="range" min="12" max="48" step="1" value="'+Number(x.text_size_px||22)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>สีข้อความ</label><div style="display:flex;align-items:center;gap:12px"><input name="text_color" type="color" value="'+esc(x.text_color||'#ffffff')+'" oninput="previewBannerSettings()" style="width:64px;height:42px;padding:3px"><strong id="banner-text-color-value">'+esc(x.text_color||'#ffffff')+'</strong></div></div>'+
 '<div class="field"><label>สีขอบตัวอักษร</label><div style="display:flex;align-items:center;gap:12px"><input name="text_outline_color" type="color" value="'+esc(x.text_outline_color||'#000000')+'" oninput="previewBannerSettings()" style="width:64px;height:42px;padding:3px"><strong id="banner-text-outline-color-value">'+esc(x.text_outline_color||'#000000')+'</strong></div></div>'+
 '<div class="field"><label>ความหนาขอบตัวอักษร <strong id="banner-text-outline-width-value">'+Number(x.text_outline_width_px||0)+' px</strong></label><input name="text_outline_width_px" type="range" min="0" max="6" step="0.5" value="'+Number(x.text_outline_width_px||0)+'" oninput="previewBannerSettings()"></div>'+
 '<div class="field"><label>ตัวอย่างแบนเนอร์ (ตามอัตราส่วนจริง)</label><div id="banner-live-preview" class="banner-live-preview" style="width:'+Number(x.width_percent||100)+'%;aspect-ratio:16 / 9"><img id="banner-live-image" src="" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none"><div class="banner-live-copy"><strong id="banner-live-title">'+esc(x.title||'ตัวอย่างแบนเนอร์')+'</strong><span id="banner-live-subtitle">'+esc(x.subtitle||'ข้อความรอง')+'</span></div></div></div>'+
 '<div class="field"><label>ลิงก์เมื่อคลิก</label><input name="link_url" type="url" value="'+esc(x.link_url)+'" placeholder="https://..."></div>'+
 '<div class="field"><label>ลำดับแสดง</label><input name="sort_order" type="number" value="'+(Number(x.sort_order)||0)+'"></div>'+
 '<label class="check-line"><input type="checkbox" name="active" '+(x.active?'checked':'')+'> เปิดแสดงบนเว็บไซต์</label><button class="btn btn-primary" style="width:100%">บันทึกแบนเนอร์</button></form>';
 showModal(html);
 bannerCropState=null;bannerCropBindCanvas();
 const form=document.getElementById('banner-form');form.elements.aspect_ratio.value=selectedRatio;
 form.elements.custom_width.value=selectedRatio==='custom'?savedCustomParts[0]:bannerRatioPreset(selectedRatio).w;
 form.elements.custom_height.value=selectedRatio==='custom'?savedCustomParts[1]:bannerRatioPreset(selectedRatio).h;
 if(x.image_url)bannerCropLoadImage(x.image_url);
 form.onsubmit=async e=>{
  e.preventDefault();const submit=form.querySelector('button[type="submit"],button:not([type])');if(submit)submit.disabled=true;
  try{
   const data=new FormData(form),ratioId=form.elements.aspect_ratio.value,dimensions=bannerCropDimensions();
   if(ratioId==='custom'&&(!Number.isInteger(Number(form.elements.custom_width.value))||!Number.isInteger(Number(form.elements.custom_height.value))||Number(form.elements.custom_width.value)<200||Number(form.elements.custom_height.value)<200||Number(form.elements.custom_width.value)>4096||Number(form.elements.custom_height.value)>4096||Number(form.elements.custom_width.value)/Number(form.elements.custom_height.value)<0.1||Number(form.elements.custom_width.value)/Number(form.elements.custom_height.value)>10))throw new Error('กำหนดขนาด 200–4096 px และอัตราส่วนต้องอยู่ระหว่าง 1:10 ถึง 10:1');
   const aspectRatio=ratioId==='custom'?String(Number(form.elements.custom_width.value))+':'+String(Number(form.elements.custom_height.value)):ratioId;
   let imageUrl=x.image_url;
   if(bannerCropState?.loading)throw new Error('กรุณารอให้ภาพโหลดเสร็จก่อนบันทึก');
   if(bannerCropState?.img){notify('กำลังครอปและอัปโหลดภาพแบนเนอร์');imageUrl=await bannerCropCreateUpload();}
   else if(imageUrl)throw new Error('ไม่สามารถเตรียมภาพเดิมสำหรับครอปได้ กรุณาอัปโหลดภาพอีกครั้ง');
   if(!imageUrl)throw new Error('กรุณาอัปโหลดรูปภาพแบนเนอร์');
   const body={title:data.get('title'),subtitle:data.get('subtitle'),image_url:imageUrl,link_url:data.get('link_url'),sort_order:Number(data.get('sort_order')),active:!!data.get('active'),width_percent:Number(data.get('width_percent')),height_px:Math.round(1000*dimensions.h/dimensions.w),aspect_ratio:aspectRatio,overlay_opacity:Number(data.get('overlay_opacity'))/100,text_size_px:Number(data.get('text_size_px')),text_color:data.get('text_color'),text_outline_color:data.get('text_outline_color'),text_outline_width_px:Number(data.get('text_outline_width_px'))};
   await api('/api/admin/banners'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify(body)});
   closeModal();await loadAdminBanners();notify('บันทึกแบนเนอร์และขนาดภาพแล้ว');
  }catch(err){notify(err.message||'บันทึกแบนเนอร์ไม่สำเร็จ');if(submit)submit.disabled=false;}
 };
 previewBannerSettings();
}
function previewBannerSettings(){
 const form=document.getElementById('banner-form');if(!form)return;
 const width=Number(form.elements.width_percent.value),opacity=Number(form.elements.overlay_opacity.value)/100,textSize=Number(form.elements.text_size_px.value),textColor=form.elements.text_color.value,outlineColor=form.elements.text_outline_color.value,outlineWidth=Number(form.elements.text_outline_width_px.value);
 const ratio=form.elements.aspect_ratio.value==='custom'?Number(form.elements.custom_width.value)/Math.max(1,Number(form.elements.custom_height.value)):(()=>{const p=bannerRatioPreset(form.elements.aspect_ratio.value);return p.w/p.h})();
 const outlineShadow=outlineWidth>0?Array.from({length:8},(_,n)=>{const a=n*Math.PI/4;return (Math.cos(a)*outlineWidth)+'px '+(Math.sin(a)*outlineWidth)+'px 0 '+outlineColor}).join(','):'none';
 const preview=document.getElementById('banner-live-preview'),image=document.getElementById('banner-live-image'),title=document.getElementById('banner-live-title'),subtitle=document.getElementById('banner-live-subtitle');
 preview.style.width=width+'%';preview.style.aspectRatio=String(ratio);preview.style.height='auto';preview.style.minHeight='0';image.style.opacity=opacity;
 title.style.fontSize=textSize+'px';title.style.color=textColor;title.style.webkitTextFillColor=textColor;title.style.textShadow=outlineShadow;
 subtitle.style.fontSize=Math.round(textSize*.68)+'px';subtitle.style.color=textColor;subtitle.style.webkitTextFillColor=textColor;subtitle.style.textShadow=outlineShadow;
 document.getElementById('banner-width-value').textContent=width+'%';document.getElementById('banner-opacity-value').textContent=Math.round(opacity*100)+'%';document.getElementById('banner-text-size-value').textContent=textSize+' px';document.getElementById('banner-text-color-value').textContent=textColor;document.getElementById('banner-text-outline-color-value').textContent=outlineColor;document.getElementById('banner-text-outline-width-value').textContent=outlineWidth+' px';
 title.textContent=form.elements.title.value||'ตัวอย่างแบนเนอร์';subtitle.textContent=form.elements.subtitle.value||'ข้อความรอง';
}
function deleteBanner(id){showModal('<h2>ยืนยันการลบแบนเนอร์</h2><p class="modal-desc">เมื่อลบแล้ว แบนเนอร์นี้จะไม่แสดงบนเว็บไซต์</p><button class="btn btn-danger" style="width:100%" onclick="confirmDeleteBanner(&quot;'+esc(id)+'&quot;)">ยืนยันลบแบนเนอร์</button>')}
async function confirmDeleteBanner(id){try{await api('/api/admin/banners/'+encodeURIComponent(id),{method:'DELETE'});closeModal();loadAdminBanners();notify('ลบแบนเนอร์แล้ว')}catch(e){notify(e.message)}}

function previewImageUpload(inputId,previewId){const input=document.getElementById(inputId),box=document.getElementById(previewId);if(!input||!box)return;const file=input.files&&input.files[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){input.value='';notify('รองรับ JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB');return}const url=URL.createObjectURL(file);box.innerHTML='<img class="slip-preview" src="'+url+'" alt="ภาพตัวอย่าง">'}
async function uploadImageFile(file){if(!(file instanceof File)||!file.size)throw new Error('กรุณาเลือกรูปภาพ');const form=new FormData();form.append('file',file);return api('/api/admin/uploads/images',{method:'POST',body:form})}
function goToGames(){go('games')}
function menuGo(page){closeModal();go(page)}
let customerWheelData=null,wheelSpinning=false,adminWheelData=null;
function wheelPeriodText(campaign){
 if(!campaign)return "ยังไม่มีการตั้งค่ากิจกรรม";
 const toDate=value=>new Date(String(value||"").replace(" ","T")+"+07:00");
 const start=toDate(campaign.starts_at),end=new Date(toDate(campaign.ends_at).getTime()-1000);
 const opts={timeZone:"Asia/Bangkok",day:"numeric",month:"short",year:"numeric"};
 return start.toLocaleDateString("th-TH",opts)+" – "+end.toLocaleDateString("th-TH",opts);
}
function drawLuckyWheel(prizes){
 const canvas=document.getElementById("ny-wheel-canvas");if(!canvas)return;
 const size=600,ratio=Math.max(1,Math.min(2,window.devicePixelRatio||1));
 canvas.width=size*ratio;canvas.height=size*ratio;
 const ctx=canvas.getContext("2d");ctx.setTransform(ratio,0,0,ratio,0,0);
 const cx=size/2,cy=size/2,r=276;
 ctx.clearRect(0,0,size,size);
 let angle=-Math.PI/2;
 const palette=["#F4B7D4","#C9A8EA","#A99BE4","#F0C59E","#F3D98B","#A9D9C7","#F3A9AE","#D2C9E7"];
 (prizes||[]).forEach((prize,index)=>{
  const sliceAngle=(Math.PI*2)/Math.max(1,(prizes||[]).length);
  const next=angle+sliceAngle;
  ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,angle,next);ctx.closePath();
  ctx.fillStyle=/^#[0-9a-f]{6}$/i.test(prize.color||"")?prize.color:palette[index%palette.length];ctx.fill();
  ctx.lineWidth=4;ctx.strokeStyle="#fff7e5";ctx.stroke();
  const mid=(angle+next)/2,labelRadius=178,tx=cx+Math.cos(mid)*labelRadius,ty=cy+Math.sin(mid)*labelRadius;
  const text=Number(prize.discount_satang)>0?(Number(prize.discount_satang)/100).toLocaleString("th-TH")+"฿":"วืด";
  const arcWidth=sliceAngle*labelRadius,fontSize=Math.max(12,Math.min(25,arcWidth/(Math.max(1,Array.from(text).length)*.9)));
  ctx.save();ctx.translate(tx,ty);ctx.rotate(mid+Math.PI/2);
  const normalized=(mid+Math.PI*2)%(Math.PI*2);if(normalized>Math.PI/2&&normalized<Math.PI*1.5)ctx.rotate(Math.PI);
  ctx.textAlign="center";ctx.textBaseline="middle";ctx.shadowColor="#6a477744";ctx.shadowBlur=4;
  ctx.fillStyle="#fff";ctx.font="900 "+fontSize+"px system-ui, sans-serif";
  ctx.fillText(text,0,0,arcWidth*.9);ctx.restore();
  angle=next;
 });
 ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.lineWidth=12;ctx.strokeStyle="#fff4c8";ctx.stroke();
 ctx.beginPath();ctx.arc(cx,cy,r-9,0,Math.PI*2);ctx.lineWidth=3;ctx.strokeStyle="#b88543";ctx.stroke();
 for(let n=0;n<24;n++){
  const a=-Math.PI/2+n*Math.PI*2/24,x=cx+Math.cos(a)*(r-1),y=cy+Math.sin(a)*(r-1);
  ctx.beginPath();ctx.arc(x,y,4.4,0,Math.PI*2);ctx.fillStyle="#fff8dd";ctx.fill();
 }
 canvas.style.transition="none";canvas.style.transform="rotate(0deg)";
}
function wheelCouponStatusLabel(status){
 return ({available:"พร้อมใช้งาน",used:"ใช้แล้ว",expired:"หมดอายุ",cancelled:"ยกเลิกแล้ว"})[status]||status;
}
function wheelCouponMarkup(c){
 return '<div class="wheel-coupon-card"><div><strong>'+esc(c.code)+'</strong><small>หมดอายุ '+esc(adminThaiDate(c.expires_at))+' · '+esc(wheelCouponStatusLabel(c.status))+'</small></div><div class="wheel-coupon-amount">-'+money(c.discount_satang)+'</div></div>';
}
async function wheelPage(){
 app.innerHTML='<div class="page-shell wheel-page"><div class="wrap"><section class="wheel-hero"><span class="wheel-kicker" id="wheel-kicker"><i class="fa-solid fa-sparkles"></i> CREAMYU NEW YEAR 2027</span><h1 class="wheel-title" id="wheel-headline">NEW YEAR LUCKY WHEEL</h1><p class="wheel-subtitle">หมุนวงล้อลุ้นรับส่วนลดเติมเกม ตั้งแต่ 2–20 บาท พร้อมของขวัญพิเศษจาก CREAMYU</p><span class="wheel-date-pill" id="wheel-period"><i class="fa-regular fa-calendar"></i> กิจกรรม 25 ธ.ค. – 5 ม.ค.</span><div class="wheel-stage"><div class="wheel-pointer"></div><canvas id="ny-wheel-canvas" class="wheel-canvas" width="600" height="600"></canvas><div class="wheel-hub"><div><strong>SPIN</strong><small>CREAMYU</small></div></div></div><button id="wheel-spin-button" class="btn wheel-spin-button" onclick="spinLuckyWheel()"><i class="fa-solid fa-gift"></i> หมุนวงล้อเลย!</button><div id="wheel-spin-note" class="wheel-spin-note">กำลังตรวจสอบสิทธิ์ของคุณ...</div><div class="wheel-rights"><span class="wheel-right-pill"><i class="fa-solid fa-sun"></i> ฟรี <strong id="wheel-free-left">—</strong> ครั้ง</span><span class="wheel-right-pill"><i class="fa-solid fa-bolt"></i> โบนัสเติมเกม <strong id="wheel-topup-left">—</strong> ครั้ง</span><span class="wheel-right-pill"><i class="fa-solid fa-ticket"></i> สิทธิ์คงเหลือ <strong id="wheel-total-left">—</strong></span></div><div id="wheel-login-area" style="margin-top:12px"></div></section><div class="wheel-content-grid"><section class="wheel-panel"><h3><i class="fa-solid fa-gem" style="color:#c28bb6"></i> รางวัลที่มีโอกาสได้รับ</h3><div id="wheel-prize-list" class="wheel-prize-list"><div class="help">กำลังโหลดรางวัล...</div></div></section><section class="wheel-panel"><h3><i class="fa-solid fa-ticket" style="color:#c28bb6"></i> คูปองส่วนลดของฉัน</h3><div id="wheel-coupons-list"><div class="help">กำลังโหลดคูปอง...</div></div></section></div><section class="wheel-panel" style="margin-top:16px"><h3><i class="fa-solid fa-clock-rotate-left" style="color:#c28bb6"></i> ประวัติการหมุนล่าสุด</h3><div id="wheel-history-list"><div class="help">กำลังโหลดประวัติ...</div></div></section><div style="text-align:center;margin:18px 0"><button class="btn btn-soft" onclick="go(&quot;games&quot;)>เลือกเกมเพื่อเติมเกม <i class="fa-solid fa-arrow-right"></i></button></div></div></div>';
 await loadCustomerWheel();
}
async function loadCustomerWheel(){
 try{
  const d=await api("/api/wheel");customerWheelData=d;
  const period=document.getElementById("wheel-period");if(period&&d.campaign)period.innerHTML='<i class="fa-regular fa-calendar"></i> '+esc(wheelPeriodText(d.campaign));
  const kicker=document.getElementById("wheel-kicker"),headline=document.getElementById("wheel-headline");
  if(kicker)kicker.innerHTML='<i class="fa-solid fa-sparkles"></i> '+esc(d.campaign?.kicker_text||'CREAMYU NEW YEAR 2027');
  if(headline)headline.textContent=d.campaign?.headline_text||'NEW YEAR LUCKY WHEEL';
  drawLuckyWheel(d.prizes||[]);
  const free=document.getElementById("wheel-free-left"),topup=document.getElementById("wheel-topup-left"),total=document.getElementById("wheel-total-left");
  if(free)free.textContent=d.logged_in?String(d.free_spins_remaining||0):"เข้าสู่ระบบ";
  if(topup)topup.textContent=d.logged_in?String(d.topup_spins_remaining||0):"—";
  if(total)total.textContent=d.logged_in?String(d.available_spins||0):"—";
  const button=document.getElementById("wheel-spin-button"),note=document.getElementById("wheel-spin-note"),login=document.getElementById("wheel-login-area");
  const goodOdds=Number(d.weights_total_bp)===10000,open=!!d.campaign?.is_open;
  if(button)button.disabled=wheelSpinning||!d.logged_in||!open||!goodOdds||Number(d.available_spins||0)<1;
  if(note)note.textContent=!d.logged_in?"เข้าสู่ระบบเพื่อรับสิทธิ์หมุนฟรีวันละ 1 ครั้ง":!open?"กิจกรรมยังไม่เปิดหรือสิ้นสุดแล้ว":!goodOdds?"วงล้อยังอยู่ระหว่างตั้งค่า โปรดติดต่อแอดมิน":Number(d.available_spins||0)<1?"ใช้สิทธิ์วันนี้ครบแล้ว พรุ่งนี้กลับมาหมุนฟรีได้อีก": "คุณมีสิทธิ์หมุน "+d.available_spins+" ครั้ง";
  if(login)login.innerHTML=d.logged_in?"":'<button class="btn btn-soft btn-small" onclick="go(&quot;signin&quot;)><i class="fa-solid fa-right-to-bracket"></i> เข้าสู่ระบบเพื่อหมุน</button>';
  const prizeBox=document.getElementById("wheel-prize-list");
  if(prizeBox)prizeBox.innerHTML=(d.prizes||[]).map(p=>'<div class="wheel-prize-item"><span class="wheel-prize-swatch" style="background:'+esc(p.color||"#dba8c8")+'"></span><span>'+esc(p.label)+'</span></div>').join("")||'<div class="empty">ยังไม่มีรายการรางวัล</div>';
  const couponBox=document.getElementById("wheel-coupons-list");
  if(couponBox){
   const rows=(d.coupons||[]).slice().sort((a,b)=>(a.status==="available"?0:1)-(b.status==="available"?0:1));
   couponBox.innerHTML=rows.length?rows.map(wheelCouponMarkup).join(""):'<div class="empty">ยังไม่มีคูปองส่วนลด ลองหมุนวงล้อเพื่อรับรางวัลนะคะ</div>';
  }
  const historyBox=document.getElementById("wheel-history-list");
  if(historyBox)historyBox.innerHTML=(d.history||[]).length?(d.history||[]).map(x=>'<div class="wheel-history-row"><span><strong>'+esc(x.prize_label_snapshot)+'</strong><small style="display:block;color:#9a8ca0;margin-top:3px">'+esc(adminThaiDate(x.created_at))+'</small></span><strong style="color:'+(Number(x.discount_satang)>0?'#b16d9a':'#978b9b')+'">'+(Number(x.discount_satang)>0?'-'+money(x.discount_satang):'ไม่ได้รับส่วนลด')+'</strong></div>').join(""):'<div class="empty">ยังไม่มีประวัติการหมุน</div>';
 }catch(error){
  const note=document.getElementById("wheel-spin-note");if(note)note.textContent=error.message||"ไม่สามารถโหลดข้อมูลวงล้อได้";
 }
}
async function spinLuckyWheel(){
 if(wheelSpinning)return;
 if(!customerWheelData?.logged_in){go("signin");return}
 const button=document.getElementById("wheel-spin-button"),canvas=document.getElementById("ny-wheel-canvas"),note=document.getElementById("wheel-spin-note");
 wheelSpinning=true;if(button){button.disabled=true;button.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> กำลังหมุน...'}if(note)note.textContent="ขอให้โชคดีนะคะ ✨";
 try{
  const result=await api("/api/wheel/spin",{method:"POST",body:"{}"});
  if(canvas){canvas.style.transition="transform 6.4s cubic-bezier(.12,.72,.08,1)";canvas.style.transform="rotate("+Number(result.spin.rotation_degrees||2160)+"deg)"}
  await new Promise(resolve=>setTimeout(resolve,6600));
  await loadCustomerWheel();
  const spin=result.spin,amount=Number(spin.discount_satang||0);
  const coupon=spin.coupon;
  showModal('<div style="text-align:center;padding:8px 0"><div style="font-size:42px;margin-bottom:8px">'+(amount>0?'🎉':'💗')+'</div><h2 style="margin:0">วงล้อหยุดแล้ว!</h2><div class="wheel-result-prize"><small>คุณได้รับรางวัล</small><strong>'+(amount>0?'ส่วนลด '+money(amount):'ไม่ได้รับส่วนลด')+'</strong><small>'+(amount>0?'นำคูปองไปใช้ตอนสั่งซื้อได้เลย':'ขอบคุณที่ร่วมสนุก ลองใหม่ได้เมื่อมีสิทธิ์นะคะ')+'</small></div>'+(coupon?'<div style="color:#8d7790;font-size:12px">รหัสคูปองส่วนลด</div><div class="wheel-result-coupon">'+esc(coupon.code)+'</div><button class="btn btn-soft" style="width:100%" onclick="copyWheelCoupon(&quot;'+esc(coupon.code)+'&quot;)"><i class="fa-regular fa-copy"></i> คัดลอกรหัสคูปอง</button><p class="help">ใช้ได้ถึง '+esc(adminThaiDate(coupon.expires_at))+' · ใช้ได้ครั้งเดียว</p>':'')+'<button class="btn btn-primary" style="width:100%;margin-top:12px" onclick="closeModal()">ตกลง</button></div>');
 }catch(error){notify(error.message||"หมุนวงล้อไม่สำเร็จ")}
 finally{wheelSpinning=false;if(button){button.disabled=!customerWheelData?.logged_in||!customerWheelData?.campaign?.is_open||Number(customerWheelData?.weights_total_bp)!==10000||Number(customerWheelData?.available_spins||0)<1;button.innerHTML='<i class="fa-solid fa-gift"></i> หมุนวงล้อเลย!'}}
}
async function copyWheelCoupon(code){
 try{await navigator.clipboard.writeText(String(code||""));notify("คัดลอกรหัสคูปองแล้ว")}
 catch{notify("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาจดรหัส "+code)}
}
function adminWheelLocalDate(value){return String(value||"").replace(" ","T").slice(0,16)}
function wheelUtcToLocalInput(value){
 if(!value)return "";
 const date=new Date(String(value).replace(" ","T")+"Z");
 return Number.isFinite(date.getTime())?new Date(date.getTime()+7*3600000).toISOString().slice(0,16):"";
}
async function loadAdminWheel(){
 const box=document.getElementById("admin-wheel-panel");if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดการตั้งค่าวงล้อ...</div>';
 try{
  adminWheelData=await api("/api/admin/wheel");renderAdminWheel();
  await Promise.all([loadAdminWheelHistory(),loadAdminWheelCoupons()]);
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดการตั้งค่าวงล้อได้: '+esc(error.message)+'</div>'}
}
function renderAdminWheel(){
 const box=document.getElementById("admin-wheel-panel");if(!box||!adminWheelData)return;
 const c=adminWheelData.campaign,prizes=adminWheelData.prizes||[],stats=adminWheelData.stats||{},total=Number(adminWheelData.weights_total_bp||0);
 box.innerHTML='<div class="wheel-admin-stats"><div class="wheel-admin-stat"><small>จำนวนครั้งที่หมุน</small><strong>'+Number(stats.total_spins||0).toLocaleString("th-TH")+'</strong></div><div class="wheel-admin-stat"><small>คูปองพร้อมใช้</small><strong>'+Number(stats.available_coupons||0).toLocaleString("th-TH")+'</strong></div><div class="wheel-admin-stat"><small>คูปองใช้แล้ว</small><strong>'+Number(stats.used_coupons||0).toLocaleString("th-TH")+'</strong></div><div class="wheel-admin-stat"><small>สิทธิ์โบนัสจากเติมเกม</small><strong>'+Number(stats.topup_credits||0).toLocaleString("th-TH")+'</strong></div></div><div class="wheel-admin-card"><h3 style="margin-top:0">ตั้งค่ากิจกรรม</h3><form id="admin-wheel-settings-form"><div class="field"><label>ชื่อกิจกรรม (หลังบ้าน)</label><input name="name" maxlength="100" required value="'+esc(c.name)+'"></div><div class="field"><label>ข้อความป้ายด้านบนวงล้อ</label><input name="kicker_text" maxlength="80" value="'+esc(c.kicker_text||'CREAMYU NEW YEAR 2027')+'"></div><div class="field"><label>หัวข้อหลักบนวงล้อ</label><input name="headline_text" maxlength="100" value="'+esc(c.headline_text||'NEW YEAR LUCKY WHEEL')+'"></div><div class="field"><label>วันและเวลาเริ่มกิจกรรม (เวลาไทย)</label><input name="starts_at" type="datetime-local" required value="'+adminWheelLocalDate(c.starts_at)+'"></div><div class="field"><label>วันและเวลาสิ้นสุดกิจกรรม (เวลาไทย)</label><input name="ends_at" type="datetime-local" required value="'+adminWheelLocalDate(c.ends_at)+'"></div><div class="grid-2"><div class="field"><label>สิทธิ์ฟรีต่อวัน</label><input name="daily_free_limit" type="number" min="0" max="10" step="1" value="'+Number(c.daily_free_limit)+'"></div><div class="field"><label>สิทธิ์โบนัสจากเติมเกมต่อวัน</label><input name="daily_topup_limit" type="number" min="0" max="10" step="1" value="'+Number(c.daily_topup_limit)+'"></div></div><div class="field"><label>อายุคูปอง (วัน)</label><input name="coupon_valid_days" type="number" min="1" max="90" step="1" value="'+Number(c.coupon_valid_days)+'"></div><label class="check-line"><input name="active" type="checkbox" '+(c.active?'checked':'')+'> เปิดใช้งานวงล้อโปรโมชั่น</label><button type="submit" class="btn btn-primary" data-admin-permission="wheel.manage" style="width:100%;margin-top:12px">บันทึกการตั้งค่ากิจกรรม</button></form></div><div class="wheel-admin-card"><div class="panel-head"><h3 style="margin:0">รางวัลและโอกาสออกรางวัล</h3><button class="btn btn-primary btn-small" data-admin-permission="wheel.manage" onclick="wheelPrizeEditor()">เพิ่มรางวัล</button></div><div class="wheel-weight-total"><span>โอกาสรวมของรางวัลที่เปิดใช้งาน</span><strong style="color:'+(total===10000?'#3c9870':'#c27a49')+'">'+(total/100).toFixed(2)+'% '+(total===10000?'✓':'· ต้องเท่ากับ 100%')+'</strong></div><div class="table-wrap"><table class="data-table"><thead><tr><th>รางวัล</th><th>ส่วนลด</th><th>โอกาส</th><th>ได้รับแล้ว</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>'+prizes.map(p=>'<tr><td><span class="wheel-prize-color" style="background:'+esc(p.color)+'"></span><strong>'+esc(p.label)+'</strong></td><td>'+(Number(p.discount_satang)>0?money(p.discount_satang):'ไม่ได้ส่วนลด')+'</td><td>'+((Number(p.weight_bp)||0)/100).toFixed(2)+'%</td><td>'+Number(p.won_count||0)+'</td><td>'+(p.active?'เปิด':'ปิด')+'</td><td><div style="display:flex;gap:5px"><button class="btn btn-soft btn-small" data-admin-permission="wheel.manage" data-id="'+esc(p.id)+'" onclick="wheelPrizeEditor(this.dataset.id)">แก้ไข</button><button class="btn btn-danger btn-small" data-admin-permission="wheel.manage" data-id="'+esc(p.id)+'" onclick="wheelDeletePrize(this.dataset.id)">ลบ</button></div></td></tr>').join("")+'</tbody></table></div></div><div class="wheel-admin-card"><div class="panel-head"><h3 style="margin:0">ประวัติการหมุนของลูกค้า</h3><button class="btn btn-soft btn-small" onclick="loadAdminWheelHistory()">รีเฟรช</button></div><div id="admin-wheel-history"><div class="help">กำลังโหลด...</div></div></div><div class="wheel-admin-card"><div class="panel-head"><h3 style="margin:0">คูปองส่วนลดทั้งหมด</h3><button class="btn btn-soft btn-small" onclick="loadAdminWheelCoupons()">รีเฟรช</button></div><div id="admin-wheel-coupons"><div class="help">กำลังโหลด...</div></div></div>';
 const form=document.getElementById("admin-wheel-settings-form");
 if(form)form.onsubmit=saveAdminWheelSettings;
 applyAdminPermissionControls();
}
async function saveAdminWheelSettings(e){
 e.preventDefault();const form=e.target,f=new FormData(form);
 const body={name:f.get("name"),kicker_text:f.get("kicker_text"),headline_text:f.get("headline_text"),starts_at:f.get("starts_at"),ends_at:f.get("ends_at"),daily_free_limit:Number(f.get("daily_free_limit")),daily_topup_limit:Number(f.get("daily_topup_limit")),coupon_valid_days:Number(f.get("coupon_valid_days")),active:form.elements.active.checked};
 const button=form.querySelector('button[type="submit"]');if(button){button.disabled=true;button.textContent="กำลังบันทึก..."}
 try{await api("/api/admin/wheel",{method:"PUT",body:JSON.stringify(body)});notify("บันทึกการตั้งค่าวงล้อแล้ว");await loadAdminWheel()}
 catch(error){notify(error.message||"บันทึกการตั้งค่าไม่สำเร็จ")}
 finally{if(button){button.disabled=false;button.textContent="บันทึกการตั้งค่ากิจกรรม"}}
}
function wheelPrizeEditor(id){
 const prize=(adminWheelData?.prizes||[]).find(x=>x.id===id)||{label:"",discount_satang:0,weight_bp:0,color:"#DDA5C8",active:1};
 showModal('<h2>'+(id?'แก้ไขรางวัล':'เพิ่มรางวัลใหม่')+'</h2><form id="wheel-prize-form"><div class="field"><label>ชื่อรางวัล</label><input name="label" maxlength="80" required value="'+esc(prize.label)+'" placeholder="เช่น ส่วนลด 5 บาท"></div><div class="field"><label>จำนวนส่วนลด (บาท) · ใส่ 0 สำหรับไม่ได้รับส่วนลด</label><input name="discount_baht" type="number" min="0" max="10000" step=".01" required value="'+(Number(prize.discount_satang||0)/100).toFixed(2)+'"></div><div class="field"><label>เปอร์เซ็นต์โอกาสออกรางวัล (%)</label><input name="chance_percent" type="number" min="0" max="100" step=".01" required value="'+(Number(prize.weight_bp||0)/100).toFixed(2)+'"><small class="help">ผลรวมของรางวัลที่เปิดใช้งานต้องเท่ากับ 100%</small></div><div class="field"><label>สีของช่องรางวัล</label><input name="color" type="color" value="'+esc(prize.color||"#DDA5C8")+'" style="height:44px;width:100%"></div><label class="check-line"><input name="active" type="checkbox" '+(prize.active?'checked':'')+'> เปิดใช้งานรางวัลนี้</label><button class="btn btn-primary" type="submit" style="width:100%;margin-top:14px">บันทึกรางวัล</button></form>');
 document.getElementById("wheel-prize-form").onsubmit=async e=>{
  e.preventDefault();const f=e.target,fd=new FormData(f),body={label:fd.get("label"),discount_baht:Number(fd.get("discount_baht")),chance_percent:Number(fd.get("chance_percent")),color:fd.get("color"),active:f.elements.active.checked};
  try{await api("/api/admin/wheel/prizes"+(id?"/"+encodeURIComponent(id):""),{method:id?"PUT":"POST",body:JSON.stringify(body)});closeModal();notify("บันทึกรางวัลแล้ว");await loadAdminWheel()}
  catch(error){notify(error.message||"บันทึกรางวัลไม่สำเร็จ")}
 };
}
function wheelDeletePrize(id){
 const prize=(adminWheelData?.prizes||[]).find(x=>x.id===id);if(!prize)return;
 showModal('<h2>ลบรางวัลนี้?</h2><p class="modal-desc">ต้องการลบรางวัล <strong>'+esc(prize.label)+'</strong> ใช่หรือไม่ หากมีประวัติการได้รับรางวัล ระบบจะเก็บประวัติเดิมไว้และปิดรางวัลแทนการลบถาวร</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="wheelDeletePrizeNow(&quot;'+esc(id)+'&quot;)">ยืนยันลบ</button></div>');
}
async function wheelDeletePrizeNow(id){
 try{await api("/api/admin/wheel/prizes/"+encodeURIComponent(id),{method:"DELETE"});closeModal();notify("ลบรางวัลแล้ว");await loadAdminWheel()}
 catch(error){notify(error.message||"ลบรางวัลไม่สำเร็จ")}
}
async function loadAdminWheelHistory(){
 const box=document.getElementById("admin-wheel-history");if(!box)return;
 try{const d=await api("/api/admin/wheel/history"),rows=d.history||[];
  box.innerHTML=rows.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>ลูกค้า</th><th>รางวัล</th><th>สิทธิ์</th><th>คูปอง</th><th>วันเวลา</th></tr></thead><tbody>'+rows.map(x=>'<tr><td><strong>'+esc(x.username)+'</strong></td><td>'+esc(x.prize_label_snapshot)+'<div class="help">'+(Number(x.discount_satang)>0?money(x.discount_satang):'ไม่มีส่วนลด')+'</div></td><td>'+(x.credit_type==='topup'?'โบนัสเติมเกม':'หมุนฟรี')+'</td><td>'+esc(x.coupon_code||'—')+(x.coupon_status?'<div class="help">'+esc(wheelCouponStatusLabel(x.coupon_status))+'</div>':'')+'</td><td>'+esc(adminThaiDate(x.created_at))+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">ยังไม่มีประวัติการหมุน</div>';
 }catch(error){box.innerHTML='<div class="empty">'+esc(error.message)+'</div>'}
}
async function loadAdminWheelCoupons(){
 const box=document.getElementById("admin-wheel-coupons");if(!box)return;
 try{const d=await api("/api/admin/wheel/coupons"),rows=d.coupons||[];window.adminWheelCouponRows=rows;
  box.innerHTML=rows.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>คูปอง / ลูกค้า</th><th>ส่วนลด</th><th>สถานะ</th><th>หมดอายุ</th><th>ออเดอร์</th><th></th></tr></thead><tbody>'+rows.map(x=>'<tr><td><strong>'+esc(x.code)+'</strong><div class="help">'+esc(x.username||'')+'</div></td><td>'+money(x.discount_satang)+'</td><td>'+esc(wheelCouponStatusLabel(x.status))+'</td><td>'+esc(adminThaiDate(x.expires_at))+'</td><td>'+esc(x.used_order_no||'—')+'</td><td>'+(x.status!=='used'?'<button class="btn btn-soft btn-small" data-id="'+esc(x.id)+'" onclick="wheelEditCoupon(this.dataset.id)">แก้ไข</button>':'<span class="help">ล็อกแล้ว</span>')+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">ยังไม่มีคูปอง</div>';
 }catch(error){box.innerHTML='<div class="empty">'+esc(error.message)+'</div>'}
}
function wheelEditCoupon(id){
 const c=(adminWheelData?.coupons||[]).find(x=>x.id===id);
 const current=window.adminWheelCouponRows?.find(x=>x.id===id);
 const coupon=current||c;
 if(!coupon){loadAdminWheelCoupons().then(()=>notify("โหลดข้อมูลคูปองแล้ว กรุณากดแก้ไขอีกครั้ง"));return}
 showModal('<h2>แก้ไขคูปอง</h2><p class="modal-desc">'+esc(coupon.code)+' · '+esc(coupon.username||'')+'</p><form id="wheel-coupon-form"><div class="field"><label>ส่วนลด (บาท)</label><input name="discount_baht" type="number" min="0.01" step=".01" value="'+(Number(coupon.discount_satang)/100)+'"></div><div class="field"><label>วันหมดอายุ (เวลาไทย)</label><input name="expires_at" type="datetime-local" value="'+wheelUtcToLocalInput(coupon.expires_at)+'"></div><div class="field"><label>สถานะ</label><select name="status"><option value="available" '+(coupon.status==="available"?'selected':'')+'>พร้อมใช้งาน</option><option value="cancelled" '+(coupon.status==="cancelled"?'selected':'')+'>ยกเลิก</option><option value="expired" '+(coupon.status==="expired"?'selected':'')+'>หมดอายุ</option></select></div><div class="field"><label>หมายเหตุแอดมิน</label><input name="admin_note" maxlength="500" value="'+esc(coupon.admin_note||'')+'"></div><button type="submit" class="btn btn-primary" style="width:100%">บันทึกคูปอง</button></form>');
 document.getElementById("wheel-coupon-form").onsubmit=async e=>{
  e.preventDefault();const f=e.target,fd=new FormData(f);
  try{await api("/api/admin/wheel/coupons/"+encodeURIComponent(id),{method:"PATCH",body:JSON.stringify({discount_baht:Number(fd.get("discount_baht")),expires_at:fd.get("expires_at"),status:fd.get("status"),admin_note:fd.get("admin_note")})});closeModal();notify("อัปเดตคูปองแล้ว");await loadAdminWheelCoupons()}
  catch(error){notify(error.message||"แก้ไขคูปองไม่สำเร็จ")}
 };
}
function showMoreMenu(){const links=[['wheel','fa-gift','วงล้อสุ่มรางวัล'],['announcements','fa-bullhorn','ประกาศ'],['notifications','fa-bell','การแจ้งเตือน'],['wallet','fa-wallet','กระเป๋าเครดิต'],['orders','fa-receipt','ประวัติออเดอร์'],['account','fa-user','บัญชีของฉัน'],['messages','fa-comments','ข้อความกับร้านค้า'],['agent','fa-store','สมัครตัวแทน']];if(state.user)links.push(['reviews','fa-star','รายการรีวิว']);if(state.user&&state.user.role==='admin')links.push(['admin','fa-screwdriver-wrench','จัดการร้าน']);const rows=links.map(x=>'<button class="btn btn-outline" style="width:100%;justify-content:flex-start;margin:4px 0" onclick="menuGo(\''+x[0]+'\')"><i class="fa-solid '+x[1]+'" style="width:22px"></i>'+x[2]+'</button>').join('');showModal('<h2>เมนูเพิ่มเติม</h2><p class="modal-desc">เลือกส่วนที่ต้องการเข้าใช้งาน</p>'+rows+'<button class="btn btn-soft" style="width:100%;margin-top:7px" onclick="installCREAMYU()"><i class="fa-solid fa-download"></i> ติดตั้ง CREAMYU บนมือถือ</button>'+(state.user?'<button class="btn btn-danger" style="width:100%;margin-top:8px" onclick="closeModal();logout()"><i class="fa-solid fa-right-from-bracket"></i> ออกจากระบบ</button>':'<button class="btn btn-primary" style="width:100%;margin-top:8px" onclick="menuGo(\'signin\')">เข้าสู่ระบบ</button>'))}
async function announcementsPage(){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><div class="section-head"><div><div class="section-kicker">CREAMYU</div><h2>ประกาศ</h2><p class="section-sub">ข่าวสารและรายละเอียดจากร้านค้า</p></div></div><div id="public-announcements"><div class="empty">กำลังโหลดประกาศ...</div></div></div></div></div>';try{const d=await api('/api/announcements');const box=document.getElementById('public-announcements');if(!box)return;box.innerHTML=d.announcements.length?d.announcements.map(x=>'<button class="announce-list-item" style="display:block;width:100%;text-align:left" onclick="openAnnouncement(\''+esc(x.id)+'\')"><strong>'+esc(x.title)+'</strong><div class="help" style="margin-top:5px">'+esc(x.updated_at||x.created_at||'')+'</div><span class="text-link" style="display:inline-block;margin-top:7px">อ่านประกาศ <i class="fa-solid fa-arrow-right"></i></span></button>').join(''):'<div class="empty">ยังไม่มีประกาศในขณะนี้</div>'}catch(e){document.getElementById('public-announcements').textContent='ไม่สามารถโหลดประกาศได้'}}
async function openAnnouncement(id){
 try{
  const d=await api('/api/announcements/'+encodeURIComponent(id)),a=d.announcement,files=d.attachments||[];
  const fileHtml=files.map(x=>{
   const url='/api/announcement-files/'+encodeURIComponent(x.id);
   let preview='';
   if(x.mime_type==='application/pdf'){
    const vid='creamyu-pdf-'+x.id;
    preview='<div class="pdf-viewer" id="'+vid+'" data-pdf-url="'+url+'">'+
     '<div class="pdf-toolbar">'+
      '<div class="pdf-page-controls"><button type="button" class="pdf-control" aria-label="หน้าก่อนหน้า" onclick="creamyuPdfPage(\''+vid+'\',-1)"><i class="fa-solid fa-chevron-left"></i></button>'+
      '<input class="pdf-page-input" id="'+vid+'-page" type="number" min="1" value="1" aria-label="เลขหน้า" onchange="creamyuPdfGoPage(\''+vid+'\',this.value)">'+
      '<span id="'+vid+'-pages">/ --</span><button type="button" class="pdf-control" aria-label="หน้าถัดไป" onclick="creamyuPdfPage(\''+vid+'\',1)"><i class="fa-solid fa-chevron-right"></i></button></div>'+
      '<div class="pdf-zoom-controls"><button type="button" class="pdf-control" aria-label="ซูมออก" onclick="creamyuPdfZoom(\''+vid+'\',-10)"><i class="fa-solid fa-minus"></i></button>'+
      '<strong class="pdf-zoom-label" id="'+vid+'-zoom">100%</strong>'+
      '<button type="button" class="pdf-control" aria-label="ซูมเข้า" onclick="creamyuPdfZoom(\''+vid+'\',10)"><i class="fa-solid fa-plus"></i></button>'+
      '<button type="button" class="pdf-fit-control" onclick="creamyuPdfFit(\''+vid+'\')">พอดีหน้าจอ</button></div>'+
     '</div><div class="pdf-viewer-status" id="'+vid+'-status">กำลังเตรียมตัวอ่าน PDF...</div>'+
     '<div class="pdf-stage" id="'+vid+'-stage"><div class="pdf-canvas-wrap" id="'+vid+'-canvas"></div></div></div>';
   }else if(String(x.mime_type||'').startsWith('image/'))preview='<img loading="lazy" src="'+url+'" alt="'+esc(x.file_name)+'">';
   else preview='<div class="notice-box">ไฟล์นี้ไม่รองรับการแสดงตัวอย่างในเบราว์เซอร์ กรุณาดาวน์โหลดเพื่อเปิดดู</div>';
   return '<div class="announcement-attachment"><strong>'+esc(x.file_name)+'</strong>'+preview+'<a class="btn btn-soft btn-small" style="margin-top:9px" href="'+url+'?download=1"><i class="fa-solid fa-download"></i> ดาวน์โหลด</a></div>';
  }).join('');
  showModal('<div class="section-kicker">ประกาศจาก CREAMYU</div><h2>'+esc(a.title)+'</h2><div class="help" style="margin-bottom:15px">'+esc(a.updated_at||a.created_at||'')+'</div><div class="announce-preview">'+a.html_content+'</div>'+(files.length?'<h3 style="margin-top:20px">เอกสารแนบ</h3>'+fileHtml:''));
  document.querySelector('#modal-root .modal').style.width='min(960px,100%)';
  files.filter(x=>x.mime_type==='application/pdf').forEach(x=>creamyuPdfLoad('creamyu-pdf-'+x.id,'/api/announcement-files/'+encodeURIComponent(x.id)));
 }catch(e){notify(e.message)}
}
window.CREAMYU_PDF_VIEWERS=window.CREAMYU_PDF_VIEWERS||{};
async function creamyuPdfLibrary(){
 if(window.CREAMYU_PDFJS)return window.CREAMYU_PDFJS;
 if(!window.__creamYuPdfReadyWait){
  window.__creamYuPdfReadyWait=new Promise((resolve,reject)=>{
   const started=Date.now();
   const check=()=>{if(window.CREAMYU_PDFJS){resolve(window.CREAMYU_PDFJS);return}if(Date.now()-started>20000){reject(new Error('โหลดระบบอ่าน PDF ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่'));return}setTimeout(check,120)};
   check();
  });
 }
 return window.__creamYuPdfReadyWait;
}
async function creamyuPdfLoad(id,url){
 const host=document.getElementById(id),status=document.getElementById(id+'-status');if(!host||!status)return;
 const state={id,url,pdf:null,page:1,zoom:1,fitScale:1,renderTask:null};window.CREAMYU_PDF_VIEWERS[id]=state;
 status.textContent='กำลังโหลดเอกสาร PDF...';
 try{
  const pdfjs=await creamyuPdfLibrary();
  const response=await fetch(url,{credentials:'same-origin',cache:'no-store'});
  if(!response.ok)throw new Error('ไม่สามารถเปิดเอกสารได้ ('+response.status+')');
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.length<5||new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')throw new Error('ไฟล์ที่ได้รับไม่ใช่เอกสาร PDF ที่ถูกต้อง');
  const task=pdfjs.getDocument({data:bytes,isEvalSupported:false,enableXfa:false});
  state.loadingTask=task;state.pdf=await task.promise;
  const pageCount=document.getElementById(id+'-pages');if(pageCount)pageCount.textContent='/ '+state.pdf.numPages;
  const input=document.getElementById(id+'-page');if(input){input.max=state.pdf.numPages;input.value=1}
  await creamyuPdfRender(id);
 }catch(error){
  console.error('creamyu_pdf_preview_failed',error);
  if(status)status.textContent=error.message||'ไม่สามารถแสดงตัวอย่าง PDF ได้';
 }
}
async function creamyuPdfRender(id){
 const s=window.CREAMYU_PDF_VIEWERS[id],stage=document.getElementById(id+'-stage'),canvasBox=document.getElementById(id+'-canvas'),status=document.getElementById(id+'-status');
 if(!s?.pdf||!stage||!canvasBox)return;
 try{
  if(s.renderTask){try{s.renderTask.cancel()}catch{}s.renderTask=null}
  const page=await s.pdf.getPage(s.page),raw=page.getViewport({scale:1});
  const available=Math.max(180,stage.clientWidth-24);
  s.fitScale=available/raw.width;
  const viewport=page.getViewport({scale:s.fitScale*s.zoom});
  const dpr=Math.min(window.devicePixelRatio||1,2);
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  canvas.width=Math.ceil(viewport.width*dpr);canvas.height=Math.ceil(viewport.height*dpr);
  canvas.style.width=Math.ceil(viewport.width)+'px';canvas.style.height=Math.ceil(viewport.height)+'px';
  canvas.setAttribute('role','img');canvas.setAttribute('aria-label','เอกสาร PDF หน้า '+s.page);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  canvasBox.replaceChildren(canvas);
  if(status)status.textContent='กำลังแสดงหน้า '+s.page+' จาก '+s.pdf.numPages;
  const task=page.render({canvasContext:ctx,viewport});s.renderTask=task;
  await task.promise;if(s.renderTask===task)s.renderTask=null;
  if(status)status.textContent='';
  const input=document.getElementById(id+'-page');if(input)input.value=s.page;
  const zoom=document.getElementById(id+'-zoom');if(zoom)zoom.textContent=Math.round(s.zoom*100)+'%';
 }catch(error){
  if(error?.name==='RenderingCancelledException')return;
  console.error('creamyu_pdf_render_failed',error);
  if(status)status.textContent='แสดงหน้าเอกสารไม่สำเร็จ กรุณาลองใหม่';
 }
}
function creamyuPdfZoom(id,delta){
 const s=window.CREAMYU_PDF_VIEWERS[id];if(!s?.pdf)return;
 s.zoom=Math.max(.5,Math.min(3,s.zoom+delta/100));creamyuPdfRender(id);
}
function creamyuPdfFit(id){const s=window.CREAMYU_PDF_VIEWERS[id];if(!s?.pdf)return;s.zoom=1;creamyuPdfRender(id)}
function creamyuPdfPage(id,delta){const s=window.CREAMYU_PDF_VIEWERS[id];if(!s?.pdf)return;s.page=Math.max(1,Math.min(s.pdf.numPages,s.page+delta));creamyuPdfRender(id)}
function creamyuPdfGoPage(id,value){const s=window.CREAMYU_PDF_VIEWERS[id];if(!s?.pdf)return;const n=Number(value);if(!Number.isInteger(n))return;s.page=Math.max(1,Math.min(s.pdf.numPages,n));creamyuPdfRender(id)}

async function loadAdminAnnouncements(){const box=document.getElementById('admin-announcements-list');if(!box)return;try{const d=await api('/api/admin/announcements');box.innerHTML=d.announcements.length?d.announcements.map(x=>'<div class="contact-card" style="margin:9px 0"><div><strong>'+esc(x.title)+'</strong><div class="help">'+(x.active?'เผยแพร่แล้ว':'ฉบับร่าง')+' · ไฟล์แนบ '+Number(x.attachment_count||0)+' รายการ</div></div><div style="display:flex;gap:6px"><button class="btn btn-soft btn-small" onclick="announcementEditor(\''+esc(x.id)+'\')">แก้ไข</button><button class="btn btn-danger btn-small" onclick="deleteAnnouncement(\''+esc(x.id)+'\')">ลบ</button></div></div>').join(''):'<div class="empty">ยังไม่มีประกาศ</div>'}catch(e){box.textContent='โหลดประกาศไม่ได้'}}
let editingAnnouncementId='';
async function announcementEditor(id){let a={title:'',html_content:'',active:0},files=[];if(id){const d=await api('/api/admin/announcements/'+encodeURIComponent(id));a=d.announcement;files=d.attachments||[]}editingAnnouncementId=id||'';const attachments=files.map(x=>'<div class="contact-card" style="padding:10px;margin:7px 0"><div><strong>'+esc(x.file_name)+'</strong><div class="help">'+(Number(x.file_size||0)/1024/1024).toFixed(2)+' MB</div></div><button class="btn btn-danger btn-small" onclick="deleteAnnouncementAttachment(\''+esc(x.id)+'\')">ลบไฟล์</button></div>').join('');showModal('<h2>'+(id?'แก้ไขประกาศ':'เพิ่มประกาศ')+'</h2><form id="announcement-form"><div class="field"><label>หัวข้อประกาศ</label><input name="title" required maxlength="160" value="'+esc(a.title)+'"></div><div class="field"><label>จัดรูปแบบข้อความ</label><div class="announce-toolbar"><button type="button" title="ตัวหนา" onmousedown="event.preventDefault()" onclick="announceCommand(\'bold\')"><b>B</b></button><button type="button" title="ตัวเอียง" onmousedown="event.preventDefault()" onclick="announceCommand(\'italic\')"><i>I</i></button><button type="button" title="ขีดเส้นใต้" onmousedown="event.preventDefault()" onclick="announceCommand(\'underline\')"><u>U</u></button><button type="button" title="หัวข้อ" onmousedown="event.preventDefault()" onclick="announceCommand(\'formatBlock\',\'h2\')">H</button><button type="button" title="รายการหัวข้อ" onmousedown="event.preventDefault()" onclick="announceCommand(\'insertUnorderedList\')"><i class="fa-solid fa-list-ul"></i></button><button type="button" title="รายการลำดับ" onmousedown="event.preventDefault()" onclick="announceCommand(\'insertOrderedList\')"><i class="fa-solid fa-list-ol"></i></button><button type="button" title="ลิงก์" onmousedown="event.preventDefault()" onclick="announceLink()"><i class="fa-solid fa-link"></i></button><button type="button" title="เส้นคั่น" onmousedown="event.preventDefault()" onclick="announceCommand(\'insertHorizontalRule\')"><i class="fa-solid fa-minus"></i></button><button type="button" onclick="toggleAnnouncementHtml()">HTML</button><button type="button" onclick="previewAnnouncement()"><i class="fa-regular fa-eye"></i> พรีวิว</button></div><div id="announce-editor" class="announce-editor" contenteditable="true">'+(a.html_content||'')+'</div><textarea id="announce-html" style="display:none;width:100%;min-height:240px;border:1px solid var(--line);border-radius:0 0 13px 13px;padding:13px;font-family:monospace" spellcheck="false"></textarea></div><div id="announce-preview" class="announce-preview" style="display:none;margin-top:12px"></div><div class="field"><label>แนบไฟล์เอกสาร</label><input id="announce-files" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv"><span class="help">รองรับ PDF, รูปภาพ, Word, Excel, PowerPoint, TXT และ CSV ขนาดไม่เกิน 20 MB ต่อไฟล์ · บันทึกประกาศก่อนแนบไฟล์</span></div><div id="announce-attachments">'+(attachments||'<div class="help">ยังไม่มีไฟล์แนบ</div>')+'</div><label class="check-line"><input type="checkbox" name="active" '+(a.active?'checked':'')+'> เผยแพร่ให้ลูกค้าเห็น</label><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-primary" type="submit">บันทึกประกาศ</button><button class="btn btn-outline" type="button" onclick="uploadAnnouncementFiles()">อัปโหลดไฟล์ที่เลือก</button></div></form>');const modal=document.querySelector('#modal-root .modal');modal.style.width='min(900px,100%)';document.getElementById('announcement-form').onsubmit=saveAnnouncement}
function announceCommand(command,value){const editor=document.getElementById('announce-editor');if(!editor||editor.style.display==='none')return;editor.focus();document.execCommand(command,false,value||null)}
function announceLink(){const href=prompt('วางลิงก์ HTTPS');if(href&&/^https:\/\//i.test(href))announceCommand('createLink',href);else if(href)notify('ลิงก์ต้องขึ้นต้นด้วย https://')}
function toggleAnnouncementHtml(){const editor=document.getElementById('announce-editor'),source=document.getElementById('announce-html');if(!editor||!source)return;if(source.style.display==='none'){source.value=editor.innerHTML;source.style.display='block';editor.style.display='none'}else{editor.innerHTML=source.value;source.style.display='none';editor.style.display='block'}}
function previewAnnouncement(){const box=document.getElementById('announce-preview'),editor=document.getElementById('announce-editor'),source=document.getElementById('announce-html');if(!box)return;const html=source.style.display!=='none'?source.value:editor.innerHTML;box.innerHTML=html;box.style.display=box.style.display==='none'?'block':'none'}
async function saveAnnouncement(e){e.preventDefault();const f=new FormData(e.target),source=document.getElementById('announce-html'),editor=document.getElementById('announce-editor'),html=source.style.display!=='none'?source.value:editor.innerHTML,body={title:f.get('title'),html_content:html,active:!!f.get('active')};try{const d=await api('/api/admin/announcements'+(editingAnnouncementId?'/'+encodeURIComponent(editingAnnouncementId):''),{method:editingAnnouncementId?'PUT':'POST',body:JSON.stringify(body)});editingAnnouncementId=editingAnnouncementId||d.id;notify('บันทึกประกาศแล้ว');loadAdminAnnouncements();if(document.getElementById('announce-files')?.files?.length)await uploadAnnouncementFiles()}catch(err){notify(err.message)}}
async function uploadAnnouncementFiles(){if(!editingAnnouncementId){notify('กรุณาบันทึกประกาศก่อนแนบไฟล์');return}const input=document.getElementById('announce-files'),files=Array.from(input?.files||[]);if(!files.length){notify('กรุณาเลือกไฟล์ก่อน');return}for(const file of files){const form=new FormData();form.append('file',file);try{await api('/api/admin/announcements/'+encodeURIComponent(editingAnnouncementId)+'/attachments',{method:'POST',body:form})}catch(err){notify(file.name+': '+err.message);return}}notify('อัปโหลดไฟล์เรียบร้อยแล้ว');await announcementEditor(editingAnnouncementId);loadAdminAnnouncements()}
async function deleteAnnouncementAttachment(id){if(!editingAnnouncementId)return;try{await api('/api/admin/announcements/'+encodeURIComponent(editingAnnouncementId)+'/attachments/'+encodeURIComponent(id),{method:'DELETE'});await announcementEditor(editingAnnouncementId);loadAdminAnnouncements()}catch(e){notify(e.message)}}
function deleteAnnouncement(id){showModal('<h2>ยืนยันการลบประกาศ</h2><p class="modal-desc">ประกาศและไฟล์แนบทั้งหมดจะถูกลบ</p><button class="btn btn-danger" style="width:100%" onclick="confirmDeleteAnnouncement(\''+esc(id)+'\')">ยืนยันลบ</button>')}
async function confirmDeleteAnnouncement(id){try{await api('/api/admin/announcements/'+encodeURIComponent(id),{method:'DELETE'});closeModal();loadAdminAnnouncements();notify('ลบประกาศแล้ว')}catch(e){notify(e.message)}}

async function loadAdminReviews(){
 const box=document.getElementById('admin-reviews-content');if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดรีวิว...</div>';
 try{
  const [data,settings]=await Promise.all([api('/api/admin/reviews'),api('/api/admin/reviews/settings')]);
  const settingForm=canAdmin('reviews.settings')?'<div class="panel-card" style="margin-bottom:18px"><h3 style="margin:0 0 5px">แก้ไขลิงก์รีวิว Facebook</h3><p class="section-sub">ลิงก์นี้จะแสดงเป็นปุ่มใน Popup หลังคำสั่งซื้อสำเร็จ</p><form id="review-facebook-settings-form"><div class="field"><label for="review-facebook-url">ลิงก์รีวิว Facebook</label><input id="review-facebook-url" type="url" value="'+esc(settings.facebook_url||'')+'" required placeholder="https://www.facebook.com/share/..."></div><button class="btn btn-primary" type="submit"><i class="fa-solid fa-floppy-disk"></i> บันทึกลิงก์</button></form></div>':'';
  const rows=(data.reviews||[]);
  const table=rows.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>ลูกค้า</th><th>คำสั่งซื้อ</th><th>รายการ</th><th>คะแนน</th><th>รีวิว</th><th>วันที่</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><strong>'+esc(r.username||'สมาชิก')+'</strong><div class="help">'+esc(r.email||'')+'</div></td><td>'+esc(r.order_no||'')+'</td><td>'+esc(r.game_name_snapshot||'')+'<div class="help">'+esc(r.package_name_snapshot||'')+'</div></td><td><span class="review-card-stars">'+('★'.repeat(Number(r.rating))+'☆'.repeat(5-Number(r.rating)))+'</span></td><td style="white-space:normal;min-width:220px;max-width:360px">'+esc(r.review_text)+'</td><td>'+esc(adminThaiDate(r.created_at))+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty"><i class="fa-regular fa-star"></i><div>ยังไม่มีรีวิวจากลูกค้า</div></div>';
  box.innerHTML=settingForm+'<div class="panel-head"><h3>รีวิวทั้งหมด ('+rows.length+')</h3><button class="btn btn-soft btn-small" type="button" onclick="copyPublicReviewsLink()"><i class="fa-regular fa-copy"></i> คัดลอกลิงก์หน้ารีวิว</button></div>'+table;
  const form=document.getElementById('review-facebook-settings-form');
  if(form)form.onsubmit=async event=>{event.preventDefault();const button=form.querySelector('button[type="submit"]');if(button)button.disabled=true;try{const saved=await api('/api/admin/reviews/settings',{method:'PUT',body:JSON.stringify({facebook_url:document.getElementById('review-facebook-url').value.trim()})});document.getElementById('review-facebook-url').value=saved.facebook_url;notify('บันทึกลิงก์รีวิว Facebook แล้ว')}catch(error){notify(error.message||'บันทึกลิงก์ไม่สำเร็จ')}finally{if(button)button.disabled=false}};
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดรีวิวได้: '+esc(error.message)+'</div>'}
}
async function loadAdminReports(){const box=document.getElementById('admin-reports-content');if(!box)return;try{const d=await api('/api/admin/reports');box.innerHTML='<div class="section-head"><h2>สรุปรายวัน 30 วันล่าสุด</h2></div>'+(d.daily.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>วันที่</th><th>ออเดอร์</th><th>ยอดขาย</th><th>ต้นทุน</th><th>กำไรขั้นต้น</th></tr></thead><tbody>'+d.daily.map(x=>'<tr><td>'+esc(x.day)+'</td><td>'+x.orders+'</td><td>'+money(x.revenue_satang)+'</td><td>'+money(x.cost_satang)+'</td><td>'+money(x.profit_satang)+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">ยังไม่มีข้อมูลยอดขาย</div>')+'<p class="help" style="margin-top:10px">กำไรคำนวณจากราคาขายหักราคาทุนที่บันทึกในแพ็กเกจ ณ เวลาสร้างออเดอร์ ไม่รวมค่าธรรมเนียมและค่าใช้จ่ายอื่น</p>'}catch(e){box.textContent='ไม่สามารถโหลดรายงานได้'}}

async function loadNotificationCampaigns(){
 const box=document.getElementById("admin-campaigns-list");if(!box)return;
 try{
  const d=await api("/api/admin/notification-campaigns");
  box.innerHTML=d.campaigns.length?d.campaigns.map(x=>'<div class="contact-card" style="margin:8px 0;align-items:flex-start">'+(x.image_url?'<img src="'+esc(x.image_url)+'" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px">':'')+'<div style="flex:1;min-width:0"><strong>'+esc(x.title)+'</strong><div class="help" style="white-space:normal;margin-top:4px">'+esc(x.message)+'</div><div class="help" style="margin-top:6px">'+new Date(x.created_at+"Z").toLocaleString("th-TH")+' · '+(x.send_push?'Web Push':'')+(x.send_email?' · อีเมล':'')+'</div></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="btn btn-soft btn-small" data-admin-permission="notifications.send" onclick="resendNotificationCampaign(\''+esc(x.id)+'\')"><i class="fa-solid fa-rotate-right"></i> ส่งประกาศอีกครั้ง</button><button class="btn btn-danger btn-small" data-admin-permission="notifications.campaigns_delete" onclick="deleteNotificationCampaign(\''+esc(x.id)+'\')">ลบประกาศ</button></div></div>').join(""):'<div class="empty">ยังไม่มีประวัติการส่งแจ้งเตือน</div>';
 }catch(error){box.textContent="ไม่สามารถโหลดประวัติการส่งได้";}
}
function resendNotificationCampaign(id){
 showModal('<h2>ส่งประกาศอีกครั้ง</h2><p class="modal-desc">เลือกช่องทางที่ต้องการส่งประกาศนี้ สามารถเลือกได้หนึ่งช่องทางหรือทั้งสองช่องทาง</p><div style="display:grid;gap:12px;margin:18px 0"><label class="check-line"><input type="checkbox" id="resend-campaign-push"><span><strong>ส่ง Web Push</strong><small style="display:block;color:var(--muted);font-size:12px">ส่งไปยังอุปกรณ์ของสมาชิกที่เปิดรับการแจ้งเตือน</small></span></label><label class="check-line"><input type="checkbox" id="resend-campaign-email"><span><strong>ส่งอีเมล</strong><small style="display:block;color:var(--muted);font-size:12px">ส่งไปยังสมาชิกที่ยืนยันอีเมลแล้ว</small></span></label></div><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button id="confirm-resend-campaign" class="btn btn-primary" style="flex:1" onclick="confirmResendNotificationCampaign(&quot;'+esc(id)+'&quot;)">ยืนยันส่งอีกครั้ง</button></div>');
}
async function confirmResendNotificationCampaign(id){
 const button=document.getElementById("confirm-resend-campaign");
 const push=document.getElementById("resend-campaign-push")?.checked===true;
 const email=document.getElementById("resend-campaign-email")?.checked===true;
 if(!push&&!email){notify("กรุณาเลือกช่องทางส่งประกาศอย่างน้อยหนึ่งช่องทาง");return;}
 if(button)button.disabled=true;
 try{
  const result=await api("/api/admin/notification-campaigns/"+encodeURIComponent(id)+"/resend",{method:"POST",body:JSON.stringify({send_push:push,send_email:email})});
  closeModal();
  const channels=[push?"Web Push":"",email?"อีเมล":""].filter(Boolean).join(" และ ");
  notify("ส่งคำขอประกาศอีกครั้งผ่าน "+channels+" แล้ว","กำลังดำเนินการ");
  loadNotificationCampaigns();
 }catch(error){
  if(button)button.disabled=false;
  notify(error.message||"ไม่สามารถส่งประกาศซ้ำได้");
 }
}
function deleteNotificationCampaign(id){showModal('<h2>ยืนยันการลบประกาศ</h2><p class="modal-desc">ลบประวัติประกาศนี้ออกจาก CREAMYU หรือไม่ การแจ้งเตือนที่ส่งถึงอุปกรณ์ไปแล้วจะไม่สามารถเรียกคืนได้</p><button class="btn btn-danger" style="width:100%" onclick="confirmDeleteNotificationCampaign(&quot;'+esc(id)+'&quot;)">ยืนยันลบประกาศ</button>')}
async function confirmDeleteNotificationCampaign(id){try{await api('/api/admin/notification-campaigns/'+encodeURIComponent(id),{method:'DELETE'});closeModal();loadNotificationCampaigns();notify('ลบประกาศแล้ว')}catch(error){notify(error.message||'ไม่สามารถลบประกาศได้')}}
async function sendAdminNotification(){
 const title=document.getElementById("campaign-title").value.trim(),message=document.getElementById("campaign-message").value.trim(),link=document.getElementById("campaign-link").value.trim()||"/",file=document.getElementById("campaign-image").files[0],push=document.getElementById("campaign-push").checked,email=document.getElementById("campaign-email").checked,box=document.getElementById("campaign-result");
 if(!title||!message){notify("กรุณากรอกหัวข้อและรายละเอียด");return;}
 if(!push&&!email){notify("กรุณาเลือกช่องทางแจ้งเตือนอย่างน้อยหนึ่งช่องทาง");return;}
 try{
  box.textContent="กำลังเตรียมการแจ้งเตือน...";
  let imageUrl="";if(file){const uploaded=await uploadImageFile(file);imageUrl=uploaded.url;}
  await api("/api/admin/notifications/send",{method:"POST",body:JSON.stringify({title,message,image_url:imageUrl,link_url:link,send_push:push,send_email:email})});
  document.getElementById("campaign-title").value="";document.getElementById("campaign-message").value="";document.getElementById("campaign-image").value="";
  box.textContent="บันทึกการส่งแล้ว ระบบกำลังส่ง Web Push และอีเมลให้สมาชิก";
  notify("บันทึกการแจ้งเตือนเรียบร้อยแล้ว");loadNotificationCampaigns();
 }catch(error){box.textContent=error.message||"ไม่สามารถส่งการแจ้งเตือนได้";notify(box.textContent);}
}

async function loadAdminNotifications(){const box=document.getElementById('admin-notifications-list');if(!box)return;try{const d=await api('/api/admin/notifications');box.innerHTML=d.notifications.length?d.notifications.map(x=>'<div class="contact-card" style="margin-bottom:8px"><div><strong>'+esc(x.title)+'</strong><div class="help">'+esc(x.message)+' · '+new Date(x.created_at+'Z').toLocaleString('th-TH')+'</div></div>'+(x.is_read?'':'<button class="btn btn-soft btn-small" data-admin-permission="notifications.view" onclick="markNotificationRead(&quot;'+esc(x.id)+'&quot;)">อ่านแล้ว</button>')+'</div>').join(''):'<div class="empty">ไม่มีการแจ้งเตือน</div>'}catch(e){box.textContent='ไม่สามารถโหลดการแจ้งเตือนได้'}}
async function markNotificationRead(id){try{await api('/api/admin/notifications/'+encodeURIComponent(id)+'/read',{method:'POST',body:'{}'});loadAdminNotifications();loadAdminData()}catch(e){notify(e.message)}}
async function openPlayerData(id){
 try{
  const d=await api('/api/admin/orders/'+encodeURIComponent(id)+'/player-data');
  const copyButton=(value,label)=>'<button type="button" class="btn btn-soft btn-small" style="padding:5px 8px" title="คัดลอก'+esc(label)+'" aria-label="คัดลอก'+esc(label)+'" data-copy-value="'+esc(value)+'" data-copy-label="'+esc(label)+'" onclick="copyPaymentValue(this.dataset.copyValue,this.dataset.copyLabel)"><i class="fa-regular fa-copy"></i></button>';
  const playerId=d.player_id?'<div class="field"><label>UID / ID ผู้เล่น</label><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><strong style="font-size:16px;word-break:break-all">'+esc(d.player_id)+'</strong>'+copyButton(d.player_id,'UID')+'</div></div>':'';
  const playerNote=d.player_note?'<div class="field"><label>หมายเหตุจากลูกค้า</label><div class="notice-box" style="display:flex;align-items:flex-start;gap:8px;justify-content:space-between"><strong style="font-weight:700;word-break:break-word">'+esc(d.player_note)+'</strong>'+copyButton(d.player_note,'หมายเหตุ')+'</div></div>':'';
  const rows=Object.entries(d.player_data||{});
  const fields=rows.map(([key,value])=>{
   const label=(d.field_labels&&d.field_labels[key])||key,fieldType=(d.field_types&&d.field_types[key])||'text';
   let body='';
   if(Array.isArray(value)){
    body=value.length?'<div style="display:grid;gap:7px">'+value.map((file,index)=>'<a class="btn btn-soft" style="justify-content:flex-start;word-break:break-word;font-weight:700" href="/api/player-uploads/'+encodeURIComponent(file.id)+'" target="_blank" rel="noopener"><i class="fa-solid '+(String(file.type||'').startsWith('image/')?'fa-image':'fa-file-arrow-down')+'"></i> <strong>'+esc(file.name||('ไฟล์แนบ '+(index+1)))+'</strong></a>').join('')+'</div>':'<strong class="help">ไม่มีไฟล์แนบ</strong>';
   }else if(fieldType==='password'){
    const inputId='player-secret-'+key.replace(/[^a-z0-9_-]/gi,'-'),secret=String(value??'');
    body='<div style="display:flex;align-items:center;gap:7px"><input id="'+esc(inputId)+'" type="password" readonly value="'+esc(secret)+'" style="flex:1;min-width:0;padding:11px 12px;border:1px solid #eee2ed;border-radius:12px;background:#fffafd;color:#45394e"><button class="btn btn-soft btn-small" type="button" title="แสดง / ซ่อนรหัสผ่าน" onclick="toggleEye(&quot;'+esc(inputId)+'&quot;,this)"><i class="fa-regular fa-eye"></i></button>'+copyButton(secret,label)+'</div><span class="help">ข้อมูลนี้ถูกจัดเก็บแบบเข้ารหัสและจำกัดการเข้าถึงสำหรับแอดมินที่มีสิทธิ์</span>';
   }else{
    body='<div class="notice-box" style="display:flex;align-items:flex-start;gap:8px;justify-content:space-between;word-break:break-all"><strong style="font-weight:700;overflow-wrap:anywhere">'+esc(value===null||value===undefined?'—':String(value))+'</strong>'+(value!==null&&value!==undefined&&String(value)!==''?copyButton(String(value),label):'')+'</div>';
   }
   return '<div class="field"><label><strong>'+esc(label)+'</strong></label>'+body+'</div>';
  }).join('');
  showModal('<h2>ข้อมูลสำหรับเติมเกม</h2><p class="modal-desc">'+esc(d.order_no)+'</p>'+(playerId||playerNote||fields||'<div class="empty">ออเดอร์นี้ไม่มีข้อมูลเพิ่มเติม</div>'));
 }catch(e){notify(e.message)}
}
async function manageGameFields(gameId,gameName){
 const d=await api('/api/admin/games/'+encodeURIComponent(gameId)+'/fields');
 const typeNames={text:'ข้อความ',email:'อีเมล',url:'ลิงก์',number:'ตัวเลข',dropdown:'Dropdown',image:'รูปภาพ',file:'ไฟล์',password:'รหัส'};
 const playerIdCard='<div class="contact-card" style="margin-bottom:10px"><div><strong>UID / ID ผู้เล่น</strong><div class="help">'+(d.player_id_enabled?'ช่องหลักสำหรับรหัสผู้เล่น · จำเป็น':'ปิดใช้งานช่อง UID / ID ผู้เล่น')+'</div></div><div style="display:flex;gap:6px">'+(d.player_id_enabled?'<button class="btn btn-danger btn-small" data-admin-permission="games.fields.manage" onclick="setPlayerIdField(&quot;'+esc(gameId)+'&quot;,false)">ลบช่องนี้</button>':'<button class="btn btn-soft btn-small" data-admin-permission="games.fields.manage" onclick="setPlayerIdField(&quot;'+esc(gameId)+'&quot;,true)">เพิ่ม UID / ID</button>')+'</div></div>';
 const custom=d.fields.length?d.fields.map(x=>'<div class="contact-card" style="margin-bottom:8px"><div><strong>'+esc(x.label)+'</strong><div class="help">'+esc(typeNames[x.input_type]||x.input_type)+(x.input_type==='image'||x.input_type==='file'?' · สูงสุด '+(Number(x.max_files)||1)+(x.input_type==='image'?' รูป':' ไฟล์'):x.input_type==='dropdown'?' · '+((x.options||[]).length)+' ตัวเลือก':'')+(x.country_id?' · แสดงเฉพาะ '+esc((d.countries||[]).find(c=>c.id===x.country_id)?.name||'ตัวเลือกที่กำหนด'):' · แสดงทุกตัวเลือก')+(x.required?' · จำเป็น':' · ไม่บังคับ')+'</div></div><div style="display:flex;gap:6px"><button class="btn btn-soft btn-small" data-admin-permission="games.fields.manage" onclick="fieldEditor(&quot;'+esc(gameId)+'&quot;,&quot;'+esc(x.id)+'&quot;)">แก้ไข</button><button class="btn btn-danger btn-small" data-admin-permission="games.fields.manage" onclick="deleteGameField(&quot;'+esc(gameId)+'&quot;,&quot;'+esc(x.id)+'&quot;)">ลบ</button></div></div>').join(''):'<div class="empty">ยังไม่มีช่องข้อมูลเพิ่มเติม</div>';
 document.getElementById('package-manager').innerHTML='<div class="panel-head"><h2>ฟิลด์ข้อมูลผู้เล่น: '+esc(gameName)+'</h2><button class="btn btn-primary btn-small" data-admin-permission="games.fields.manage" onclick="fieldEditor(&quot;'+esc(gameId)+'&quot;)">เพิ่มช่องข้อมูล</button></div>'+playerIdCard+custom;
}
async function setPlayerIdField(gameId,enabled){
 try{
  await api('/api/admin/games/'+encodeURIComponent(gameId)+'/player-id-field',{method:'PUT',body:JSON.stringify({enabled})});
  await manageGameFields(gameId,'รายการช่องข้อมูล');
  notify(enabled?'เพิ่มช่อง UID / ID ผู้เล่นแล้ว':'ลบช่อง UID / ID ผู้เล่นแล้ว');
 }catch(error){notify(error.message)}
}
async function fieldEditor(gameId,id){
 let generatedKey='field_'+crypto.randomUUID().replace(/-/g,'').slice(0,16);
 const fieldData=await api('/api/admin/games/'+encodeURIComponent(gameId)+'/fields');
 let x={field_key:generatedKey,label:'',input_type:'text',placeholder:'',required:1,active:1,max_files:1,options:[],country_id:''};
 if(id)x=fieldData.fields.find(v=>v.id===id)||x;
 const selected=t=>x.input_type===t?'selected':'';
 const optionText=Array.isArray(x.options)?x.options.join('\n'):'';
 const countryOptions='<option value="">ทุกวิธีเติม / ทุกตัวเลือก</option>'+(fieldData.countries||[]).map(c=>'<option value="'+esc(c.id)+'" '+(x.country_id===c.id?'selected':'')+'>เฉพาะ '+esc(c.name)+'</option>').join('');
 showModal('<h2>'+(id?'แก้ไขช่องข้อมูล':'เพิ่มช่องข้อมูล')+'</h2><form id="field-form"><input type="hidden" name="field_key" value="'+esc(x.field_key||generatedKey)+'"><div class="field"><label>ชื่อช่องข้อมูล</label><input name="label" required maxlength="80" value="'+esc(x.label)+'" placeholder="เช่น เซิร์ฟเวอร์ที่ต้องการ"></div><div class="field"><label>ประเภทข้อมูล</label><select id="field-input-type" name="input_type" onchange="toggleFieldFileLimit()"><option value="text" '+selected('text')+'>ข้อความ</option><option value="email" '+selected('email')+'>อีเมล</option><option value="url" '+selected('url')+'>ลิงก์</option><option value="number" '+selected('number')+'>ตัวเลข</option><option value="dropdown" '+selected('dropdown')+'>Dropdown (เลือกรายการ)</option><option value="image" '+selected('image')+'>รูปภาพ</option><option value="file" '+selected('file')+'>ไฟล์</option><option value="password" '+selected('password')+'>รหัส</option></select></div><div class="field" id="field-dropdown-options" style="display:'+(x.input_type==='dropdown'?'block':'none')+'"><label>รายการตัวเลือก Dropdown</label><textarea name="options" rows="5" maxlength="10000" placeholder="พิมพ์ตัวเลือกทีละบรรทัด">'+esc(optionText)+'</textarea><span class="help">ใส่ตัวเลือกทีละบรรทัด อย่างน้อย 2 รายการ สูงสุด 100 รายการ · ลูกค้าจะเลือกได้ครั้งละ 1 รายการ</span></div><div class="field" id="field-file-limit" style="display:'+(x.input_type==='image'||x.input_type==='file'?'block':'none')+'"><label id="field-file-limit-label">เลือกได้สูงสุดกี่'+(x.input_type==='image'?'รูป':'ไฟล์')+'</label><input name="max_files" type="number" inputmode="numeric" min="1" max="10" step="1" value="'+(Number(x.max_files)||1)+'"><span class="help">กำหนดได้ตั้งแต่ 1–10 '+(x.input_type==='image'?'รูป':'ไฟล์')+' ต่อคำสั่งซื้อ</span></div><div class="field"><label>แสดงฟิลด์เมื่อเลือกวิธีเติม</label><select name="visible_country_id">'+countryOptions+'</select><span class="help">เลือกทุกวิธีเติมเพื่อแสดงเสมอ หรือกำหนดให้แสดงเฉพาะประเทศ / เซิร์ฟเวอร์ / วิธีเติมที่เลือก</span></div><div class="field"><label>ข้อความตัวอย่าง</label><input name="placeholder" maxlength="120" value="'+esc(x.placeholder||'')+'" placeholder="ข้อความที่แสดงในช่องกรอก"></div><label class="check-line"><input name="required" type="checkbox" '+(x.required?'checked':'')+'> จำเป็นต้องกรอก</label><button class="btn btn-primary" style="width:100%">บันทึกฟิลด์</button></form>');
 document.getElementById('field-form').onsubmit=async e=>{
  e.preventDefault();
  const f=new FormData(e.target),type=String(f.get('input_type')||'text'),maxFiles=['image','file'].includes(type)?Math.max(1,Math.min(10,Number(f.get('max_files'))||1)):1;
  const options=type==='dropdown'?String(f.get('options')||'').split(/\r?\n/).map(value=>value.trim()).filter(Boolean):[];
  if(type==='dropdown'&&(options.length<2||options.length>100||options.some(value=>value.length>100)||new Set(options).size!==options.length)){
   notify('Dropdown ต้องมีตัวเลือกไม่ซ้ำกันอย่างน้อย 2 รายการ และไม่เกิน 100 รายการ (รายการละไม่เกิน 100 ตัวอักษร)');
   return;
  }
  try{
   await api('/api/admin/games/'+encodeURIComponent(gameId)+'/fields'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify({field_key:f.get('field_key'),label:f.get('label'),input_type:type,max_files:maxFiles,options,placeholder:f.get('placeholder'),required:!!f.get('required'),visible_country_id:f.get('visible_country_id')||''})});
   closeModal();await manageGameFields(gameId,'รายการช่องข้อมูล');notify('บันทึกช่องข้อมูลแล้ว');
  }catch(error){notify(error.message)}
 };
}
function toggleFieldFileLimit(){
 const type=document.getElementById('field-input-type')?.value,wrap=document.getElementById('field-file-limit'),label=document.getElementById('field-file-limit-label'),dropdown=document.getElementById('field-dropdown-options');
 if(wrap){const media=type==='image'||type==='file';wrap.style.display=media?'block':'none';if(label)label.textContent='เลือกได้สูงสุดกี่'+(type==='image'?'รูป':'ไฟล์');}
 if(dropdown)dropdown.style.display=type==='dropdown'?'block':'none';
}
async function deleteGameField(gameId,id){try{await api('/api/admin/games/'+encodeURIComponent(gameId)+'/fields/'+encodeURIComponent(id),{method:'DELETE'});manageGameFields(gameId,'รายการช่องข้อมูล');notify('ลบช่องข้อมูลแล้ว')}catch(e){notify(e.message)}}
async function loadAdminMembers(){
 const box=document.getElementById('admin-members-list');if(!box)return;
 box.innerHTML='<div class="field"><label>ค้นหาชื่อผู้ใช้หรืออีเมล</label><input id="member-search" placeholder="พิมพ์เพื่อค้นหาสมาชิก" oninput="searchAdminMembers()"></div><div id="member-results"></div>';
 await searchAdminMembers();
}
let memberSearchTimer=null;
async function searchAdminMembers(){const q=document.getElementById('member-search')?.value||'';try{const d=await api('/api/admin/users?q='+encodeURIComponent(q)),box=document.getElementById('member-results');if(!box)return;box.innerHTML=d.users.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>สมาชิก</th><th>อีเมล</th><th>สถานะ</th><th>เครดิต</th><th>จัดการ</th></tr></thead><tbody>'+d.users.map(u=>{const status=u.account_status==='banned'?'แบน':u.account_status==='suspended'?'ระงับถึง '+(u.suspended_until||''):(u.role==='admin'?'ผู้ดูแล':u.agent_status==='approved'?(u.agent_suspended_until?'ระงับตัวแทน':'ตัวแทน'):u.agent_status==='pending'?'รออนุมัติ':'สมาชิก');return '<tr><td>'+esc(u.username)+'</td><td>'+esc(u.email||'—')+'</td><td>'+esc(status)+(u.ban_appeal_status==='pending'?' · มีคำร้องใหม่':'')+'</td><td>'+money(u.balance_satang)+'</td><td><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="btn btn-soft btn-small" data-admin-permission="members.restrict" onclick="memberRestrictionEditor(&quot;'+esc(u.id)+'&quot;,&quot;'+esc(u.username)+'&quot;)">จัดการบัญชี</button><button class="btn btn-soft btn-small" data-admin-permission="members.credit" onclick="memberCreditEditor(&quot;'+esc(u.id)+'&quot;,&quot;'+esc(u.username)+'&quot;)">ปรับเครดิต</button></div></td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">ไม่พบสมาชิก</div>'}catch(e){notify(e.message)}}
function memberRestrictionEditor(id,username){showModal('<h2>จัดการบัญชีสมาชิก</h2><p class="modal-desc">'+esc(username)+'</p><div class="field"><label>การดำเนินการ</label><select id="member-restriction-action" onchange="toggleMemberRestrictionFields()"><option value="suspend">ระงับการใช้งานชั่วคราว</option><option value="ban">แบนบัญชี</option><option value="unban">ยกเลิกการระงับ / ปลดแบน</option></select></div><div id="member-restriction-fields"><div class="field" id="member-restriction-until-wrap"><label>ระงับถึงวันที่และเวลา</label><input id="member-restriction-until" type="datetime-local"></div><div class="field"><label>เหตุผล</label><textarea id="member-restriction-reason" rows="3" maxlength="1500" placeholder="ระบุเหตุผลที่ชัดเจนให้สมาชิกทราบ"></textarea></div><div class="field"><label>รูปภาพประกอบ</label><input id="member-restriction-image" type="file" accept="image/png,image/jpeg,image/webp"><span class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB</span></div></div><button class="btn btn-primary" style="width:100%" onclick="saveMemberRestriction(&quot;'+esc(id)+'&quot;)">ยืนยันการดำเนินการ</button>');toggleMemberRestrictionFields()}
function toggleMemberRestrictionFields(){const a=document.getElementById('member-restriction-action')?.value,f=document.getElementById('member-restriction-fields'),u=document.getElementById('member-restriction-until-wrap');if(f)f.style.display=a==='unban'?'none':'block';if(u)u.style.display=a==='suspend'?'block':'none';}
async function saveMemberRestriction(id){const action=document.getElementById('member-restriction-action').value,reason=document.getElementById('member-restriction-reason')?.value.trim()||'',file=document.getElementById('member-restriction-image')?.files[0],until=document.getElementById('member-restriction-until')?.value;if(action!=='unban'&&!reason){notify('กรุณาระบุเหตุผล');return;}if(action==='suspend'&&!until){notify('กรุณากำหนดวันและเวลาสิ้นสุด');return;}try{let imageUrl='';if(file)imageUrl=(await uploadImageFile(file)).url;const body={action,reason,image_url:imageUrl};if(action==='suspend')body.suspended_until=new Date(until).toISOString();await api('/api/admin/users/'+encodeURIComponent(id)+'/restriction',{method:'POST',body:JSON.stringify(body)});closeModal();notify(action==='suspend'?'ระงับบัญชีสมาชิกแล้ว':action==='ban'?'แบนบัญชีสมาชิกแล้ว':'คืนสิทธิ์บัญชีแล้ว');await searchAdminMembers();}catch(error){notify(error.message||'ไม่สามารถจัดการบัญชีได้');}}

function memberCreditEditor(id,username){showModal('<h2>ปรับเครดิตสมาชิก</h2><p class="modal-desc">'+esc(username)+'</p><div class="field"><label>ดำเนินการ</label><select id="member-credit-action"><option value="add">เพิ่มเครดิต</option><option value="subtract">หักเครดิต</option></select></div><div class="field"><label>จำนวนเงิน (บาท)</label><input id="member-credit-amount" type="number" min=".01" step=".01" placeholder="เช่น 100"></div><div class="field"><label>หมายเหตุ</label><input id="member-credit-note" maxlength="200" placeholder="ระบุสาเหตุ"></div><button class="btn btn-primary" style="width:100%" onclick="saveMemberCredit(&quot;'+esc(id)+'&quot;)">ยืนยันปรับเครดิต</button>')}
async function saveMemberCredit(id){const amount=Number(document.getElementById('member-credit-amount').value),action=document.getElementById('member-credit-action').value,note=document.getElementById('member-credit-note').value;if(!Number.isFinite(amount)||amount<=0){notify('กรุณากรอกจำนวนเงินให้ถูกต้อง');return}try{await api('/api/admin/users/'+encodeURIComponent(id)+'/credit',{method:'POST',body:JSON.stringify({amount_satang:Math.round(amount*100),action,note})});closeModal();notify('ปรับเครดิตสมาชิกเรียบร้อยแล้ว');loadAdminMembers()}catch(e){notify(e.message)}}

function adminOrderActions(o){
let h='';
const canDelete=['unpaid','pending_review','rejected'].includes(o.payment_status)&&o.fulfillment_status==='not_started'&&!o.provider_order_id;
if(canDelete)h+='<button class="btn btn-danger btn-small" data-admin-permission="orders.delete" onclick="confirmDeleteOrder(&quot;'+esc(o.id)+'&quot;,&quot;'+esc(o.order_no)+'&quot;)"><i class="fa-solid fa-trash"></i> ลบ</button>';
if(canAdmin('orders.chat.view'))h+='<button class="btn btn-soft btn-small" onclick="openAdminOrderChat(&quot;'+esc(o.id)+'&quot;)"><i class="fa-regular fa-comments"></i> ติดต่อ</button>';
if(o.player_data_enc) h+='<button class="btn btn-outline btn-small" data-admin-permission="orders.view_sensitive" onclick="openPlayerData(&quot;'+esc(o.id)+'&quot;)">ข้อมูลผู้เล่น</button>';
if(o.payment_status==='pending_review') h+='<button class="btn btn-soft btn-small" data-admin-permission="orders.view_sensitive" onclick="reviewSlip(&quot;'+esc(o.id)+'&quot;)">ดูสลิป</button><button class="btn btn-primary btn-small" data-admin-permission="orders.review_payment" onclick="reviewPayment(&quot;'+esc(o.id)+'&quot;,&quot;approve&quot;)">อนุมัติ</button><button class="btn btn-danger btn-small" data-admin-permission="orders.review_payment" onclick="reviewPayment(&quot;'+esc(o.id)+'&quot;,&quot;reject&quot;)">ปฏิเสธ</button>';
if(o.payment_status==='unpaid') h+='<span class="status pending">รอลูกค้าแนบสลิป</span>';
if(o.payment_status==='rejected'){
 if(o.payment_id)h+='<button class="btn btn-outline btn-small" data-admin-permission="orders.view_sensitive" onclick="reviewSlip(&quot;'+esc(o.id)+'&quot;)">ดูสลิปเดิม</button>';
 h+='<span class="status bad">รอลูกค้าส่งสลิปใหม่</span>';
}
if(o.payment_status==='approved' && o.payment_id) h+='<button class="btn btn-outline btn-small" data-admin-permission="orders.view_sensitive" onclick="reviewSlip(&quot;'+esc(o.id)+'&quot;)">ดูสลิปที่รับแล้ว</button>';
if(o.payment_status==='approved' && o.fulfillment_status==='failed') h+='<span class="status ok">คืนเครดิตอัตโนมัติแล้ว</span>';
if(o.payment_status==='approved' && o.order_status!=='completed' && o.order_status!=='failed'){
 if(o.provider==='24term'){
  h+='<button class="btn btn-primary btn-small" data-admin-permission="orders.fulfill_24term" onclick="sendTopup(&quot;'+esc(o.id)+'&quot;)">ส่งเติม 24Term</button>';
  if(o.provider_order_id || o.fulfillment_status==='unknown' || o.fulfillment_status==='sending' || o.fulfillment_status==='processing') h+='<button class="btn btn-outline btn-small" data-admin-permission="orders.fulfill_24term" onclick="checkTopupStatus(&quot;'+esc(o.id)+'&quot;)">ตรวจสอบผล</button>';
 } else {
  h+='<button class="btn btn-primary btn-small" data-admin-permission="orders.fulfill" onclick="manualComplete(&quot;'+esc(o.id)+'&quot;)">เติมเอง: สำเร็จ</button><button class="btn btn-danger btn-small" data-admin-permission="orders.fulfill" onclick="manualFail(&quot;'+esc(o.id)+'&quot;)">เติมไม่สำเร็จ</button>';
 }
}
if(!canDelete&&(o.payment_status==='approved'||o.fulfillment_status!=='not_started')){
 h+='<span class="help">เก็บเป็นประวัติ · ไม่อนุญาตให้ลบ</span>';
}
if(!h)h='<span class="help">ไม่มีรายการที่ต้องดำเนินการ</span>';
return h;
}
function confirmDeleteOrder(id,orderNo){
 showModal('<h2>ยืนยันการลบคำสั่งซื้อ</h2><p class="modal-desc">คุณกำลังจะลบคำสั่งซื้อ <strong>'+esc(orderNo)+'</strong> พร้อมประวัติสลิปที่แนบไว้ การลบนี้ไม่สามารถย้อนกลับได้</p><div class="notice-box">ลบได้เฉพาะคำสั่งซื้อที่ยังไม่อนุมัติการชำระเงินและยังไม่เริ่มเติมเกม</div><div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="deleteAdminOrder(&quot;'+esc(id)+'&quot;)">ยืนยันลบ</button></div>');
}
async function deleteAdminOrder(id){
 try{await api('/api/admin/orders/'+encodeURIComponent(id),{method:'DELETE'});closeModal();notify('ลบคำสั่งซื้อเรียบร้อยแล้ว');loadAdminOrders();loadAdminData()}
 catch(e){notify(e.message,'ไม่สามารถลบรายการได้')}
}
async function syncAll24Term(){
 try{
  const d=await api('/api/admin/24term/sync',{method:'POST',body:'{}'});
  notify('ตรวจสอบแล้ว '+d.checked+' รายการ · สำเร็จ '+d.completed+' · ไม่สำเร็จ '+d.failed+' · ยังดำเนินการ '+d.pending,'ตรวจสอบสถานะ 24Term');
  loadAdminOrders();loadAdminData();
 }catch(e){notify(e.message)}
}
function refundAdminStatus(row){
 if(row.request_type==='cancel'&&row.status==='cancelled')return 'ลูกค้ายกเลิกแล้ว';
 return refundRequestLabel(row.status,row.request_type)||row.status||'—';
}
async function loadAdminRefunds(){
 const box=document.getElementById('admin-refunds-list');if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดคำขอ...</div>';
 try{
  const d=await api('/api/admin/order-refunds'),rows=d.requests||[];
  box.innerHTML=rows.length?rows.map(row=>{
   const status=row.status==='pending'?'pending':row.status==='approved'?'ok':row.status==='rejected'?'bad':row.status==='refunded'?'ok':'';
   let actions='';
   if(row.request_type==='refund'&&row.status==='pending'&&canAdmin('orders.refunds.review')){
    actions='<button class="btn btn-primary btn-small" onclick="reviewOrderRefund(&quot;'+esc(row.id)+'&quot;,&quot;approve&quot;)">อนุมัติ</button><button class="btn btn-danger btn-small" onclick="reviewOrderRefund(&quot;'+esc(row.id)+'&quot;,&quot;reject&quot;)">ปฏิเสธ</button>';
   }else if(row.request_type==='refund'&&row.status==='approved'&&row.payment_method!=='wallet'&&canAdmin('orders.refunds.review')){
    actions='<button class="btn btn-primary btn-small" onclick="reviewOrderRefund(&quot;'+esc(row.id)+'&quot;,&quot;complete&quot;)">ยืนยันคืนเงินแล้ว</button>';
   }else if(row.request_type==='cancel'&&row.status==='cancelled'){
    actions='<span class="help">ยกเลิกอัตโนมัติแล้ว</span>';
   }
   return '<div class="panel-card" style="margin-bottom:12px"><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><strong>'+esc(row.order_no)+'</strong><div class="help">'+esc(row.username)+' · '+esc(row.game_name_snapshot)+' / '+esc(row.package_name_snapshot)+'</div></div><span class="status '+status+'">'+esc(refundAdminStatus(row))+'</span></div><div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:10px"><span class="help">ยอด '+money(row.total_satang)+'</span><span class="help">ช่องทาง '+(row.payment_method==='wallet'?'เครดิตในกระเป๋า':'PromptPay / โอนธนาคาร')+'</span><span class="help">ส่งคำขอ '+adminThaiDate(row.created_at)+'</span></div><div style="margin-top:10px;white-space:pre-wrap;overflow-wrap:anywhere"><strong>เหตุผล</strong><div>'+esc(row.reason||'ไม่ได้ระบุ')+'</div></div>'+(row.admin_note?'<div class="help" style="margin-top:8px">หมายเหตุแอดมิน: '+esc(row.admin_note)+'</div>':'')+(row.reviewed_at?'<div class="help" style="margin-top:5px">ตรวจสอบเมื่อ '+adminThaiDate(row.reviewed_at)+'</div>':'')+'<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:14px">'+actions+'</div></div>';
  }).join(''):'<div class="empty">ยังไม่มีคำขอยกเลิกหรือคืนเงิน</div>';
  applyAdminPermissionControls();
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดคำขอได้: '+esc(error.message)+'</div>'}
}
function reviewOrderRefund(id,action){
 const title=action==='approve'?'อนุมัติคำขอคืนเงิน':action==='reject'?'ปฏิเสธคำขอคืนเงิน':'ยืนยันว่าโอนคืนเงินแล้ว';
 const detail=action==='complete'?'โปรดยืนยันเฉพาะเมื่อโอนเงินคืนผ่านช่องทางเดิมเรียบร้อยแล้ว ระบบจะบันทึกออเดอร์เป็นยกเลิกและแจ้งลูกค้า':'บันทึกหมายเหตุถึงลูกค้าได้ (ไม่บังคับ)';
 showModal('<h2>'+title+'</h2><p class="modal-desc">'+detail+'</p><div class="field"><label>หมายเหตุ (ไม่บังคับ)</label><textarea id="order-refund-review-note" rows="3" maxlength="500" placeholder="ระบุรายละเอียดเพิ่มเติม"></textarea></div><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">กลับ</button><button class="btn '+(action==='reject'?'btn-danger':'btn-primary')+'" style="flex:1" onclick="submitOrderRefundReview(&quot;'+esc(id)+'&quot;,&quot;'+action+'&quot;)">ยืนยัน</button></div>');
}
async function submitOrderRefundReview(id,action){
 const note=String(document.getElementById('order-refund-review-note')?.value||'').trim();
 try{
  await api('/api/admin/order-refunds/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({action,note})});
  closeModal();
  notify(action==='reject'?'ปฏิเสธคำขอคืนเงินแล้ว':action==='complete'?'บันทึกการคืนเงินเรียบร้อยแล้ว':'อนุมัติคำขอคืนเงินแล้ว');
  await loadAdminRefunds();loadAdminOrders();loadAdminData();
 }catch(error){notify(error.message)}
}

let backupRunnerActive=false;
function backupPhaseLabel(phase){
 return ({preparing:'เตรียมข้อมูล',database:'สำรองฐานข้อมูล D1',assets:'สำรองไฟล์ R2',manifest:'บันทึกดัชนีข้อมูล',clear:'เตรียมพื้นที่กู้คืน',insert:'กู้คืนฐานข้อมูล D1',completed:'เสร็จสมบูรณ์',failed:'เกิดข้อผิดพลาด'})[phase]||phase||'กำลังดำเนินการ';
}
function backupStatusLabel(status){
 return status==='completed'?'สำเร็จ':status==='failed'?'ไม่สำเร็จ':status==='running'?'กำลังทำงาน':status||'—';
}
function backupSizeLabel(value){
 const n=Number(value||0);if(n<1024)return n+' B';if(n<1024*1024)return (n/1024).toFixed(1)+' KB';if(n<1024*1024*1024)return (n/(1024*1024)).toFixed(1)+' MB';return (n/(1024*1024*1024)).toFixed(2)+' GB';
}
function backupProgressHtml(job){
 const p=Math.max(0,Math.min(100,Number(job.progress||0)));
 return '<div style="height:8px;border-radius:99px;background:#eee8f2;overflow:hidden;margin:8px 0"><div style="height:100%;width:'+p+'%;background:linear-gradient(90deg,#d88fb9,#a88bd7);border-radius:99px;transition:width .2s"></div></div><div class="help">'+p+'% · '+esc(backupPhaseLabel(job.phase))+'</div>';
}
function backupIllustrationHtml(){
 return '<div class="backup-progress-art" aria-hidden="true"><svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img"><defs><linearGradient id="backupCloud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2c5ff"/><stop offset=".52" stop-color="#b58be6"/><stop offset="1" stop-color="#8f73d1"/></linearGradient><linearGradient id="backupCloudSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c79be9"/><stop offset="1" stop-color="#9475d3"/></linearGradient><linearGradient id="backupPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eadcfb"/></linearGradient><linearGradient id="backupServer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c9b6ed"/></linearGradient><linearGradient id="backupOrbit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6a9d4"/><stop offset=".55" stop-color="#d7b6f3"/><stop offset="1" stop-color="#a68ce0"/></linearGradient><filter id="backupShadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter></defs><ellipse cx="260" cy="255" rx="170" ry="18" fill="#b99ad7" opacity=".18" filter="url(#backupShadow)"/><circle cx="257" cy="142" r="116" fill="#f0ddff" opacity=".48"/><path d="M64 189c57-78 150-112 235-91 62 15 112 51 153 87" fill="none" stroke="url(#backupOrbit)" stroke-width="13" stroke-linecap="round" opacity=".42"/><path d="M72 192c57 39 140 60 222 43 46-10 83-29 111-54" fill="none" stroke="#e7b6df" stroke-width="8" stroke-linecap="round" opacity=".55"/><path d="m113 73 107-29q11-3 14 8l17 84-117 35-24-87q-3-9 3-11Z" fill="#b9a0ec" opacity=".88"/><path d="m128 60 110-26q10-2 13 8l18 91-119 30-25-91q-3-9 3-12Z" fill="#d3bff4"/><path d="m145 49 111-21q10-2 12 8l18 93-120 27-24-93q-2-10 3-14Z" fill="url(#backupPaper)" stroke="#c9b4ec" stroke-width="3"/><path d="M162 68h73M168 84h65M174 100h45" stroke="#d8c8ec" stroke-width="7" stroke-linecap="round"/><path d="M151 177c-24-2-38-20-35-42 3-19 18-31 37-32 6-36 36-60 73-55 23 3 43 19 51 41 8-5 18-8 29-7 25 2 44 21 45 46 24 3 42 20 42 43 0 25-20 45-48 46H163c-27 0-48-17-48-40 0-1 0-1 0-2Z" fill="url(#backupCloud)" stroke="#ad8add" stroke-width="4"/><path d="M150 165c5-16 20-25 36-23 4-26 25-44 51-43" fill="none" stroke="#f4eaff" stroke-width="7" stroke-linecap="round" opacity=".72"/><path d="M201 130a44 44 0 0 1 68-20l9 8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="m274 99 7 21-22-3" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M281 160a44 44 0 0 1-68 20l-9-8" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="m208 191-7-21 22 3" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(357 116)"><path d="m0 12 55-22 62 23-58 25Z" fill="#e9defb" stroke="#b9a2e5" stroke-width="3"/><path d="m1 13 0 32 57 22 0-30Z" fill="#c6b3eb" stroke="#b49cde" stroke-width="3"/><path d="m58 37 56-24 2 32-58 25Z" fill="url(#backupServer)" stroke="#b49cde" stroke-width="3"/><path d="m1 52 57 22 0 31L1 84Z" fill="#bca7e4" stroke="#a88bd5" stroke-width="3"/><path d="m58 74 58-25 0 32-58 25Z" fill="#d8caf2" stroke="#a88bd5" stroke-width="3"/><path d="m1 91 57 22 0 31L1 122Z" fill="#b29add" stroke="#a88bd5" stroke-width="3"/><path d="m58 113 58-25 0 32-58 25Z" fill="#d6c9f0" stroke="#a88bd5" stroke-width="3"/><g fill="#c07db3"><circle cx="100" cy="29" r="4"/><circle cx="100" cy="67" r="4"/><circle cx="100" cy="106" r="4"/></g><g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".72"><path d="m20 25 24 9M20 64l24 9M20 103l24 9"/></g></g><path d="m415 49 7-16 7 16 16 7-16 7-7 16-7-16-16-7Z" fill="#d78bc7"/><path d="m91 125 5-11 5 11 11 5-11 5-5 11-5-11-11-5Z" fill="#dcb5ed"/><path d="m450 204 4-9 4 9 9 4-9 4-4 9-4-9-9-4Z" fill="#c39ce7"/><circle cx="398" cy="87" r="5" fill="#edc7e4"/><circle cx="99" cy="77" r="4" fill="#c4a2e9"/><circle cx="319" cy="45" r="4" fill="#e6b2d8"/></svg></div>';
}
function backupPhaseDetail(job,mode){
 const phase=String(job?.phase||'preparing');
 if(job?.status==='completed')return 'ข้อมูลของคุณถูกบันทึกเรียบร้อยแล้ว';
 if(job?.status==='failed')return job.error_message||'เกิดข้อผิดพลาดระหว่างดำเนินการ';
 if(phase==='database')return 'กำลังอ่านและบันทึกข้อมูลจากฐานข้อมูล D1';
 if(phase==='assets')return 'กำลังคัดลอกไฟล์ รูปภาพ และเอกสารใน R2';
 if(phase==='manifest')return 'กำลังตรวจสอบและจัดเก็บดัชนีชุดสำรอง';
 if(phase==='clear')return 'กำลังเตรียมพื้นที่สำหรับข้อมูลที่ต้องกู้คืน';
 if(phase==='insert')return 'กำลังนำข้อมูลกลับเข้าสู่ฐานข้อมูล D1';
 if(phase==='preparing')return mode==='restore'?'กำลังเตรียมข้อมูลสำหรับกู้คืน':'กำลังเตรียมรายการข้อมูลสำรอง';
 return 'ระบบกำลังประมวลผลข้อมูลของคุณ';
}
function backupProgressMarkup(job,mode,label,stage){
 const p=Math.max(0,Math.min(100,Number(job?.progress||0)));
 const done=job?.status==='completed',failed=job?.status==='failed';
 const title=done?(mode==='restore'?'กู้คืนข้อมูลสำเร็จ':'สำรองข้อมูลสำเร็จ'):failed?'ดำเนินการไม่สำเร็จ':(mode==='restore'?'กำลังดำเนินการกู้คืน':'กำลังสำรองข้อมูล');
 const description=done?'ระบบบันทึกข้อมูลเรียบร้อยแล้ว คุณสามารถปิดหน้าต่างนี้ได้':failed?'ไม่สามารถดำเนินการต่อได้ กรุณาตรวจสอบรายละเอียดด้านล่าง':'ระบบกำลังบันทึกและจัดเก็บข้อมูลของคุณ กรุณาอย่าปิดหน้าเว็บไซต์จนกว่าจะเสร็จ';
 const stageText=stage||((mode==='restore')?'กำลังกู้คืนข้อมูล':'กำลังสำรองข้อมูล');
 const statusIcon=job?.phase==='assets'?'fa-images':job?.phase==='manifest'?'fa-box-archive':mode==='restore'?'fa-rotate':'fa-database';
 const indicator=done?'<span class="backup-progress-complete"><i class="fa-solid fa-check"></i></span>':failed?'<span class="backup-progress-complete" style="background:#fff0f2;color:#b85d73"><i class="fa-solid fa-xmark"></i></span>':'<span class="backup-progress-spinner" aria-hidden="true"></span>';
 const error=failed?'<div class="backup-progress-error">'+esc(job.error_message||'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ')+'</div>':'';
 const footer=done||failed?'<div class="backup-progress-footer"><button class="btn btn-primary" onclick="closeModal()">ปิดหน้าต่าง</button></div>':'';
 return '<div class="backup-progress-inner" data-backup-progress="1">'+backupIllustrationHtml()+'<h2 class="backup-progress-title">'+esc(title)+'</h2><p class="backup-progress-description">'+esc(description)+'</p><div class="backup-progress-stage">'+esc(stageText)+'</div><div class="backup-progress-track"><div class="backup-progress-fill" style="width:'+p+'%"></div><span class="backup-progress-percent">'+p+'%</span></div><div class="backup-progress-status"><span class="backup-progress-status-icon"><i class="fa-solid '+statusIcon+'"></i></span><div class="backup-progress-status-copy"><div class="backup-progress-status-label">'+esc(label||backupPhaseLabel(job?.phase))+' · ('+p+'%)</div><div class="backup-progress-status-detail">'+esc(backupPhaseDetail(job,mode))+'</div></div>'+indicator+'</div>'+error+footer+'</div>';
}
function showBackupProgressModal(job,mode,label,stage){
 showModal(backupProgressMarkup(job,mode,label,stage));
 const modal=document.querySelector('#modal-root .modal');
 if(modal)modal.classList.add('backup-progress-modal');
}
function updateBackupProgressModal(job,mode,label,stage){
 const root=document.getElementById('modal-root');
 const content=document.getElementById('modal-content');
 if(!root?.classList.contains('show')||!content?.querySelector('[data-backup-progress="1"]'))return;
 const p=Math.max(0,Math.min(100,Number(job?.progress||0)));
 const done=job?.status==='completed',failed=job?.status==='failed';
 const title=content.querySelector('.backup-progress-title');
 const description=content.querySelector('.backup-progress-description');
 const stageNode=content.querySelector('.backup-progress-stage');
 const fill=content.querySelector('.backup-progress-fill');
 const percent=content.querySelector('.backup-progress-percent');
 const statusLabel=content.querySelector('.backup-progress-status-label');
 const detail=content.querySelector('.backup-progress-status-detail');
 const indicator=content.querySelector('.backup-progress-status .backup-progress-spinner,.backup-progress-status .backup-progress-complete');
 if(title)title.textContent=done?(mode==='restore'?'กู้คืนข้อมูลสำเร็จ':'สำรองข้อมูลสำเร็จ'):failed?'ดำเนินการไม่สำเร็จ':(mode==='restore'?'กำลังดำเนินการกู้คืน':'กำลังสำรองข้อมูล');
 if(description)description.textContent=done?'ระบบบันทึกข้อมูลเรียบร้อยแล้ว คุณสามารถปิดหน้าต่างนี้ได้':failed?'ไม่สามารถดำเนินการต่อได้ กรุณาตรวจสอบรายละเอียดด้านล่าง':'ระบบกำลังบันทึกและจัดเก็บข้อมูลของคุณ กรุณาอย่าปิดหน้าเว็บไซต์จนกว่าจะเสร็จ';
 if(stageNode)stageNode.textContent=stage||((mode==='restore')?'กำลังกู้คืนข้อมูล':'กำลังสำรองข้อมูล');
 if(fill)fill.style.width=p+'%';
 if(percent)percent.textContent=p+'%';
 if(statusLabel)statusLabel.textContent=(label||backupPhaseLabel(job?.phase))+' · ('+p+'%)';
 if(detail)detail.textContent=backupPhaseDetail(job,mode);
 const statusIcon=content.querySelector('.backup-progress-status-icon i');
 if(statusIcon)statusIcon.className='fa-solid '+(job?.phase==='assets'?'fa-images':job?.phase==='manifest'?'fa-box-archive':mode==='restore'?'fa-rotate':'fa-database');
 if(indicator&&done)indicator.outerHTML='<span class="backup-progress-complete"><i class="fa-solid fa-check"></i></span>';
 else if(indicator&&failed)indicator.outerHTML='<span class="backup-progress-complete" style="background:#fff0f2;color:#b85d73"><i class="fa-solid fa-xmark"></i></span>';
 if(failed&&!content.querySelector('.backup-progress-error')){
  const el=document.createElement('div');el.className='backup-progress-error';el.textContent=job.error_message||'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ';content.querySelector('[data-backup-progress="1"]')?.appendChild(el);
 }
 if((done||failed)&&!content.querySelector('.backup-progress-footer')){
  const el=document.createElement('div');el.className='backup-progress-footer';el.innerHTML='<button class="btn btn-primary" onclick="closeModal()">ปิดหน้าต่าง</button>';content.querySelector('[data-backup-progress="1"]')?.appendChild(el);
 }
}
function setBackupProgressStatus(job,mode,label,stage){
 const node=document.getElementById('backup-runner-status');
 if(node){
  const p=Math.max(0,Math.min(100,Number(job?.progress||0)));
  node.innerHTML='<div style="font-weight:600">'+esc(mode==='restore'?'กำลังกู้คืนข้อมูล':'กำลังสำรองข้อมูล')+' · '+p+'%</div>'+backupProgressHtml(job)+'<div class="help">'+esc(stage||backupPhaseLabel(job?.phase))+' · '+Number(job?.processed_rows||0)+' / '+Number(job?.total_rows||0)+' แถว · '+Number(job?.processed_objects||0)+' / '+Number(job?.total_objects||0)+' ไฟล์</div>';
 }
 updateBackupProgressModal(job,mode,label,stage);
}

async function loadAdminBackups(){
 const box=document.getElementById('admin-backups-list');if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดข้อมูลสำรอง...</div>';
 try{
  const d=await api('/api/admin/backups'),rows=d.backups||[];
  box.innerHTML=rows.length?rows.map(job=>{
   const statusClass=job.status==='completed'?'ok':job.status==='failed'?'bad':'pending';
   const buttons=(job.status==='running'?'<button class="btn btn-primary btn-small" onclick="continueAdminBackup(&quot;'+esc(job.id)+'&quot;)">ทำงานต่อ</button>':'')+(job.status==='completed'?'<button class="btn btn-soft btn-small" onclick="confirmRestoreBackup(&quot;'+esc(job.id)+'&quot;)">กู้คืนชุดนี้</button>':'')+(job.status!=='running'?'<button class="btn btn-danger btn-small" onclick="confirmDeleteBackup(&quot;'+esc(job.id)+'&quot;)">ลบ</button>':'');
   return '<div class="panel-card" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap"><div><strong>'+esc(job.id)+'</strong><div class="help">สร้างเมื่อ '+adminThaiDate(job.created_at)+'</div></div><span class="status '+statusClass+'">'+esc(backupStatusLabel(job.status))+'</span></div>'+backupProgressHtml(job)+'<div class="help">ตาราง '+Number(job.processed_tables||0)+' / '+Number(job.total_tables||0)+' · แถวข้อมูล '+Number(job.processed_rows||0)+' / '+Number(job.total_rows||0)+' · ไฟล์ '+Number(job.processed_objects||0)+' / '+Number(job.total_objects||0)+' · '+backupSizeLabel(job.total_bytes)+'</div>'+(job.error_message?'<div class="notice-box" style="margin-top:8px">'+esc(job.error_message)+'</div>':'')+'<div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:12px">'+buttons+'</div></div>';
  }).join(''):'<div class="empty">ยังไม่มีข้อมูลสำรอง กด “สำรองข้อมูลตอนนี้” เพื่อสร้างชุดแรก</div>';
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดข้อมูลสำรองได้: '+esc(error.message)+'</div>'}
}
function confirmCreateBackup(){
 showModal('<h2>สำรองข้อมูล CREAMYU</h2><p class="modal-desc">ระบบจะคัดลอกข้อมูลทุกตารางใน D1 และไฟล์ทั้งหมดใน R2 ไปเก็บเป็นชุดสำรองใหม่ โดยไม่เปลี่ยนข้อมูลหน้าร้าน</p><div class="notice-box">ควรเก็บชุดสำรองไว้ก่อนปรับระบบหรือก่อนกู้คืนข้อมูล</div><div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-primary" style="flex:1" onclick="createAdminBackup()">เริ่มสำรอง</button></div>');
}
async function driveBackupSteps(id,mode,label,stage){
 const endpoint=mode==='restore'?'restore-step':'step';
 for(let i=0;i<5000;i++){
  const d=await api('/api/admin/backups/'+encodeURIComponent(id)+'/'+endpoint,{method:'POST',body:'{}'});
  const job=d.job;
  if(job)setBackupProgressStatus(job,mode,label,stage);
  if(!job||job.status!=='running')return job;
  await new Promise(resolve=>setTimeout(resolve,150));
 }
 throw new Error('งานใช้จำนวนขั้นตอนเกินขีดจำกัดที่กำหนด กรุณาเปิดแท็บสำรองข้อมูลแล้วกดทำงานต่อ');
}
async function createAdminBackup(){
 if(backupRunnerActive)return;
 backupRunnerActive=true;closeModal();
 const initial={status:'running',phase:'preparing',progress:0,processed_rows:0,total_rows:0,processed_objects:0,total_objects:0};
 showBackupProgressModal(initial,'backup','กำลังเตรียมชุดสำรองข้อมูล','กำลังเริ่มต้น');
 setBackupProgressStatus(initial,'backup','กำลังเตรียมชุดสำรองข้อมูล','กำลังเริ่มต้น');
 try{
  const start=await api('/api/admin/backups',{method:'POST',body:'{}'});
  setBackupProgressStatus(start.job,'backup','กำลังสำรองข้อมูล','กำลังดำเนินการ');
  const job=await driveBackupSteps(start.job.id,'backup','กำลังสำรองข้อมูล','');
  if(job?.status!=='completed')throw new Error(job?.error_message||'การสำรองข้อมูลไม่สำเร็จ');
  setBackupProgressStatus(job,'backup','สำรองข้อมูลเสร็จสมบูรณ์','เสร็จสมบูรณ์');
  if(!document.getElementById('modal-root')?.classList.contains('show'))notify('สำรองข้อมูล D1 และ R2 เรียบร้อยแล้ว','สำรองข้อมูลสำเร็จ');
 }catch(error){
  const failed={status:'failed',phase:'failed',progress:0,error_message:error.message};
  setBackupProgressStatus(failed,'backup','สำรองข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
  if(!document.getElementById('modal-root')?.classList.contains('show'))showBackupProgressModal(failed,'backup','สำรองข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
  if(!document.getElementById('modal-root')?.classList.contains('show'))notify(error.message,'สำรองข้อมูลไม่สำเร็จ');
 }finally{backupRunnerActive=false;await loadAdminBackups()}
}
async function continueAdminBackup(id){
 if(backupRunnerActive)return;
 backupRunnerActive=true;
 const initial={status:'running',phase:'preparing',progress:0};
 showBackupProgressModal(initial,'backup','กำลังทำงานต่อจากชุดสำรองเดิม','กำลังดำเนินการต่อ');
 try{
  const job=await driveBackupSteps(id,'backup','กำลังสำรองข้อมูล','กำลังดำเนินการต่อ');
  if(job?.status==='completed'){
   setBackupProgressStatus(job,'backup','สำรองข้อมูลเสร็จสมบูรณ์','เสร็จสมบูรณ์');
   if(!document.getElementById('modal-root')?.classList.contains('show'))notify('สำรองข้อมูลเรียบร้อยแล้ว','สำรองข้อมูลสำเร็จ');
  }else{
   const failed=job||{status:'failed',phase:'failed',error_message:'ไม่สามารถทำงานต่อได้'};
   setBackupProgressStatus(failed,'backup','สำรองข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
   if(!document.getElementById('modal-root')?.classList.contains('show'))notify(failed.error_message||'การสำรองข้อมูลไม่สำเร็จ');
  }
 }catch(error){
  const failed={status:'failed',phase:'failed',error_message:error.message};
  setBackupProgressStatus(failed,'backup','สำรองข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
  if(!document.getElementById('modal-root')?.classList.contains('show'))notify(error.message);
 }finally{backupRunnerActive=false;await loadAdminBackups()}
}
function confirmRestoreBackup(id){
 showModal('<h2>กู้คืนข้อมูลจากชุดสำรอง</h2><p class="modal-desc">ระบบจะสร้างชุดสำรองความปลอดภัยจากข้อมูลปัจจุบันก่อน แล้วจึงกู้คืน D1 และ R2 จากชุดที่เลือก</p><div class="notice-box">การกู้คืนอาจแทนที่ข้อมูลร้านค้าปัจจุบัน ควรทำเมื่อจำเป็นเท่านั้น และห้ามปิดแท็บระหว่างดำเนินการ</div><div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="beginBackupRestore(&quot;'+esc(id)+'&quot;)">สำรองปัจจุบันและกู้คืน</button></div>');
}
async function beginBackupRestore(sourceId){
 if(backupRunnerActive)return;
 backupRunnerActive=true;closeModal();
 const initial={status:'running',phase:'preparing',progress:0};
 showBackupProgressModal(initial,'backup','กำลังเตรียมชุดสำรองความปลอดภัย','ขั้นตอนที่ 1 จาก 2');
 setBackupProgressStatus(initial,'backup','กำลังเตรียมชุดสำรองความปลอดภัย','ขั้นตอนที่ 1 จาก 2');
 try{
  const safetyStart=await api('/api/admin/backups',{method:'POST',body:'{}'});
  const safety=await driveBackupSteps(safetyStart.job.id,'backup','กำลังสำรองข้อมูลปัจจุบัน','ขั้นตอนที่ 1 จาก 2');
  if(safety?.status!=='completed')throw new Error(safety?.error_message||'ไม่สามารถสร้างชุดสำรองความปลอดภัยได้ จึงยกเลิกการกู้คืน');
  const restoreInitial={status:'running',phase:'clear',progress:0};
  showBackupProgressModal(restoreInitial,'restore','กำลังเตรียมกู้คืนข้อมูล','ขั้นตอนที่ 2 จาก 2');
  setBackupProgressStatus(restoreInitial,'restore','กำลังเตรียมกู้คืนข้อมูล','ขั้นตอนที่ 2 จาก 2');
  const restoreStart=await api('/api/admin/backups/'+encodeURIComponent(sourceId)+'/restore',{method:'POST',body:JSON.stringify({safety_backup_id:safety.id})});
  const restored=await driveBackupSteps(restoreStart.job.id,'restore','กำลังกู้คืนข้อมูลจากชุดสำรอง','ขั้นตอนที่ 2 จาก 2');
  if(restored?.status!=='completed')throw new Error(restored?.error_message||'การกู้คืนข้อมูลไม่สำเร็จ');
  setBackupProgressStatus(restored,'restore','กู้คืนข้อมูลเสร็จสมบูรณ์','เสร็จสมบูรณ์');
  if(!document.getElementById('modal-root')?.classList.contains('show'))notify('กู้คืนข้อมูลสำเร็จ กรุณาเข้าสู่ระบบใหม่อีกครั้ง','กู้คืนข้อมูลสำเร็จ');
 }catch(error){
  const failed={status:'failed',phase:'failed',error_message:error.message};
  setBackupProgressStatus(failed,'restore','กู้คืนข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
  if(!document.getElementById('modal-root')?.classList.contains('show')){
   showBackupProgressModal(failed,'restore','กู้คืนข้อมูลไม่สำเร็จ','เกิดข้อผิดพลาด');
   notify(error.message,'กู้คืนข้อมูลไม่สำเร็จ');
  }
 }finally{backupRunnerActive=false;await loadAdminBackups()}
}
function confirmDeleteBackup(id){
 showModal('<h2>ลบชุดสำรองข้อมูล</h2><p class="modal-desc">ไฟล์ D1/R2 ในชุดสำรองนี้จะถูกลบถาวร ไม่กระทบข้อมูลร้านค้าปัจจุบัน</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="deleteAdminBackup(&quot;'+esc(id)+'&quot;)">ลบชุดสำรอง</button></div>');
}
async function deleteAdminBackup(id){
 try{await api('/api/admin/backups/'+encodeURIComponent(id),{method:'DELETE'});closeModal();notify('ลบชุดสำรองแล้ว');await loadAdminBackups()}
 catch(error){notify(error.message)}
}

let legacyPlayerDataSecureChecked=false;

let adminChatPolling=null,adminChatThreadId=null,adminChatData=null,adminChatTypingTimer=null,adminChatTypingLastSent=0,adminChatProfileOpen=false;
let customerChatPolling=null,customerChatThreadId=null,customerChatData=null,customerChatTypingTimer=null,customerChatTypingLastSent=0;
function stopAdminChatPolling(){if(adminChatPolling){clearInterval(adminChatPolling);adminChatPolling=null}if(adminChatTypingTimer){clearTimeout(adminChatTypingTimer);adminChatTypingTimer=null}}
function stopCustomerChatPolling(){if(customerChatPolling){clearInterval(customerChatPolling);customerChatPolling=null}if(customerChatTypingTimer){clearTimeout(customerChatTypingTimer);customerChatTypingTimer=null}customerChatThreadId=null}
function chatThaiTime(value){
 if(!value)return '—';const raw=String(value),date=new Date(raw.includes('T')?raw:raw.replace(' ','T')+'Z');
 return Number.isFinite(date.getTime())?date.toLocaleString('th-TH',{timeZone:'Asia/Bangkok',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):raw;
}
function chatTypingHtml(active,who){return active?'<div class="chat-typing-line" id="chat-typing-line">'+esc(who||'อีกฝ่าย')+' กำลังพิมพ์ <span class="chat-typing-dots"><i></i><i></i><i></i></span></div>':'<div class="chat-typing-line" id="chat-typing-line"></div>'}
function chatMessageMarkup(message,viewer){
 if(message.sender_type==='system')return '<div class="chat-system-event">'+esc(message.content||'')+' · '+esc(chatThaiTime(message.created_at))+'</div>';
 const own=message.sender_type===viewer,attachments=Array.isArray(message.attachments)?message.attachments:[];
 const fileHtml=attachments.length?'<div class="chat-attachment-grid">'+attachments.map(file=>{
  const url=esc(file.url||'#'),name=esc(file.name||'ไฟล์แนบ'),type=String(file.type||'');
  if(type.startsWith('image/'))return '<a href="'+url+'" target="_blank" rel="noopener"><img class="chat-attachment-image" src="'+url+'" alt="'+name+'"></a>';
  const icon=type==='application/pdf'?'fa-file-pdf':type.includes('sheet')||type==='text/csv'?'fa-file-excel':type.includes('word')?'fa-file-word':type.includes('presentation')?'fa-file-powerpoint':'fa-file-arrow-down';
  return '<a class="chat-attachment-file" href="'+url+'" target="_blank" rel="noopener"><i class="fa-solid '+icon+'"></i><span>'+name+'<small style="display:block;color:#aa9eaf">'+(Number(file.size||0)/1024).toFixed(0)+' KB</small></span></a>';
 }).join('')+'</div>':'';
 const order=message.order_no?'<div class="chat-order-card"><strong><i class="fa-solid fa-receipt"></i> '+esc(message.order_no)+'</strong><small>'+esc(message.game_name_snapshot||'')+' · '+esc(message.package_name_snapshot||'')+'</small><div class="chat-order-amount">'+money(message.total_satang)+' · '+esc(statusText(message.order_status||''))+'</div>'+(viewer==='admin'&&message.order_id?'<button type="button" class="btn btn-soft btn-small" style="margin-top:8px" onclick="openAdminChatOrderDetails(\''+esc(message.order_id)+'\')">ดูรายละเอียดคำสั่งซื้อ</button>':'')+'</div>':'';
 const content=message.content?'<div>'+esc(message.content)+'</div>':'',read=own?(message.read_at?'<span class="chat-message-read">อ่านแล้ว</span>':'<span>ส่งแล้ว</span>'):'';
 return '<div class="chat-message-row '+(own?'own':'')+'"><div class="chat-bubble">'+content+order+fileHtml+'</div><div class="chat-message-meta"><span>'+esc(chatThaiTime(message.created_at))+'</span>'+read+'</div></div>';
}
function chatMessagesHtml(messages,viewer){const rows=Array.isArray(messages)?messages:[];return rows.length?rows.map(message=>chatMessageMarkup(message,viewer)).join(''):'<div class="chat-empty"><i class="fa-regular fa-comments" style="font-size:27px;display:block;margin-bottom:8px;color:#c7afc9"></i>ยังไม่มีข้อความในการสนทนานี้</div>'}
function chatOrdersOptions(orders,selected){return '<option value="">เลือกคำสั่งซื้อที่ต้องการแนบ</option>'+(orders||[]).map(order=>'<option value="'+esc(order.id)+'" '+(selected===order.id?'selected':'')+'>'+esc(order.order_no)+' · '+esc(order.game_name_snapshot||'')+' · '+money(order.total_satang)+'</option>').join('')}
async function loadAdminChatInbox(){
 const box=document.getElementById('admin-chat-inbox');if(!box)return;
 box.innerHTML='<div class="empty">กำลังโหลดการสนทนา...</div>';
 try{
  const data=await api('/api/admin/chat/inbox'),threads=data.threads||[];
  box.innerHTML=threads.length?'<div class="admin-chat-inbox-list">'+threads.map(thread=>{
   const avatar=String(thread.avatar_url||'');
   const image=avatar.startsWith('https://')?'<img src="'+esc(avatar)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'';
   const unread=Number(thread.unread_count||0)>0;
   return '<button type="button" class="admin-chat-row'+(unread?' unread':'')+'" data-thread-id="'+esc(thread.id)+'" onclick="openAdminChatThread(this.dataset.threadId)"><span class="admin-chat-avatar">'+image+'<i class="fa-solid fa-user"></i></span><span class="admin-chat-row-body"><span class="admin-chat-row-heading"><strong>'+esc(thread.username||'ลูกค้า')+'</strong><time>'+esc(chatThaiTime(thread.last_message_at||thread.started_at))+'</time></span><span class="admin-chat-row-preview">'+esc(thread.last_message||'เริ่มการสนทนา')+'</span><span class="admin-chat-row-status">'+(thread.status==='active'?'กำลังสนทนา':'จบการสนทนา')+'</span></span><span class="admin-chat-row-indicator">'+(unread?'<span class="admin-chat-unread-dot" aria-label="มีข้อความที่ยังไม่อ่าน"></span>':'')+'</span></button>';
  }).join('')+'</div>':'<div class="empty"><i class="fa-regular fa-comments"></i><div>ยังไม่มีการสนทนาจากลูกค้า</div></div>';
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดแชทได้: '+esc(error.message)+'</div>'}
}
async function openAdminChatOrderDetails(orderId){
 try{
  const data=await api('/api/admin/chat/orders/'+encodeURIComponent(orderId)),order=data.order||{},customer=data.customer||{};
  showModal('<div class="panel-head"><h2>รายละเอียดคำสั่งซื้อ</h2><button class="btn btn-soft btn-small" onclick="renderAdminChatModal(adminChatData)">กลับสู่แชท</button></div><div class="panel-card"><div class="help">เลขคำสั่งซื้อ</div><strong style="font-size:17px">'+esc(order.order_no||'—')+'</strong><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px"><div><div class="help">ลูกค้า</div><strong>'+esc(customer.username||order.username||'ลูกค้า')+'</strong></div><div><div class="help">วันที่สั่งซื้อ</div><strong>'+esc(chatThaiTime(order.created_at))+'</strong></div><div><div class="help">เกม</div><strong>'+esc(order.game_name_snapshot||'—')+'</strong></div><div><div class="help">แพ็กเกจ</div><strong>'+esc(order.package_name_snapshot||'—')+'</strong></div><div><div class="help">ยอดชำระ</div><strong>'+money(order.total_satang)+'</strong></div><div><div class="help">การชำระเงิน</div><span class="status '+(order.payment_status==='approved'?'ok':order.payment_status==='rejected'?'bad':'pending')+'">'+esc(statusText(order.payment_status||''))+'</span></div><div><div class="help">สถานะคำสั่งซื้อ</div><span class="status '+(order.order_status==='completed'?'ok':order.order_status==='failed'?'bad':'pending')+'">'+esc(statusText(order.order_status||''))+'</span></div></div></div>');
 }catch(error){notify(error.message||'โหลดรายละเอียดคำสั่งซื้อไม่สำเร็จ')}
}
async function openAdminChatThread(threadId){
 stopAdminChatPolling();
 try{
  const data=await api('/api/admin/chat/threads/'+encodeURIComponent(threadId));
  renderAdminChatModal(data);
  if(Number(data.unread_count||0)>0)await markAdminChatRead(threadId);
  const row=Array.from(document.querySelectorAll('.admin-chat-row')).find(item=>item.dataset.threadId===threadId);
  if(row){row.classList.remove('unread');const dot=row.querySelector('.admin-chat-unread-dot');if(dot)dot.remove()}
 }catch(error){notify(error.message||'เปิดการสนทนาไม่สำเร็จ')}
}
function renderAdminChatModal(data){
 adminChatProfileOpen=false;
 adminChatData=data;
 const order=data.order||{},customer=data.customer||{},conversation=data.conversation||(data.thread?data:null),thread=conversation?.thread||null;
 adminChatThreadId=thread?.id||null;
 const active=thread?.status==='active',closed=thread?.status==='closed';
 const messageArea=conversation?chatMessagesHtml(conversation.messages,'admin'):'<div class="chat-empty"><i class="fa-regular fa-comments" style="font-size:27px;display:block;margin-bottom:8px;color:#c7afc9"></i>ยังไม่มีการสนทนา<br>ร้านค้าต้องกดเริ่มการสนทนาก่อนจึงจะส่งข้อความได้</div>';
 const headerStatus=active?'<span class="chat-status-pill"><i class="chat-status-dot"></i> กำลังสนทนา</span>':closed?'<span class="chat-status-pill closed"><i class="chat-status-dot"></i> จบการสนทนาแล้ว</span>':'<span class="chat-status-pill closed">ยังไม่เริ่ม</span>';
 const startWrap=!active&&order?.id?'<div class="chat-start-wrap"><button class="btn btn-primary" onclick="startAdminChat(&quot;'+esc(order.id)+'&quot;)"><i class="fa-regular fa-comments"></i> '+(closed?'เริ่มการสนทนาใหม่':'เริ่มการสนทนา')+'</button></div>':'';
 const endButton=active?'<button class="btn btn-outline btn-small" onclick="confirmEndAdminChat()"><i class="fa-solid fa-check-double"></i> จบการสนทนา</button>':'';
 const started=thread?'<div class="help" style="padding:7px 13px;background:#fff">เริ่มการสนทนาแล้ว · '+esc(chatThaiTime(thread.started_at))+(thread.ended_at?' · จบเมื่อ '+esc(chatThaiTime(thread.ended_at)):'')+'</div>':'';
 const composer=active?'<div class="chat-order-picker"><select id="admin-chat-order-select">'+chatOrdersOptions(data.orders,order.id)+'</select><button class="btn btn-soft btn-small" type="button" onclick="sendAdminChatOrder()">แนบออเดอร์</button></div><div class="chat-composer"><textarea id="admin-chat-message" maxlength="3000" placeholder="พิมพ์ข้อความถึง '+esc(customer.username||'ลูกค้า')+'" oninput="adminChatTypingChanged()"></textarea><div class="chat-composer-actions"><div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap"><label class="chat-file-label" for="admin-chat-files"><i class="fa-solid fa-paperclip"></i> แนบรูป / ไฟล์</label><input class="chat-file-input" id="admin-chat-files" type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip"><span class="help" id="admin-chat-file-label">สูงสุด 5 ไฟล์ · 10 MB/ไฟล์</span></div><button class="btn btn-primary btn-small" onclick="sendAdminChatMessage()"><i class="fa-solid fa-paper-plane"></i> ส่งข้อความ</button></div></div>':'';
 const closedNote=closed?'<div class="chat-ended-note">การสนทนานี้จบแล้ว · ประวัติข้อความยังคงอยู่และอ่านได้</div>':'';
 showModal('<div class="chat-header"><div class="chat-header-identity"><span class="chat-avatar"><i class="fa-solid fa-store"></i></span><div class="chat-header-info"><button type="button" class="chat-profile-link" onclick="openCreamyuAdminChatProfile()">'+esc(customer.username||order.username||'ลูกค้า')+' <i class="fa-solid fa-arrow-up-right-from-square"></i></button><small>'+esc(customer.email||'')+' · '+(order.order_no?'ออเดอร์ '+esc(order.order_no):'ไม่มีออเดอร์แนบ')+'</small></div></div>'+headerStatus+'<button type="button" class="btn btn-soft btn-small" onclick="openCreamyuAdminChatProfile()">โปรไฟล์</button>'+endButton+'</div>'+started+'<div class="chat-shell" style="height:min(68vh,650px);border:0;border-radius:0"><div class="chat-messages" id="admin-chat-messages">'+messageArea+'</div>'+chatTypingHtml(!!conversation?.typing?.customer,customer.username)+'</div>'+composer+startWrap+closedNote);
 const root=document.getElementById('modal-root'),modal=root.querySelector('.modal');if(modal)modal.classList.add('chat-modal');root.classList.add('chat-open');
 const files=document.getElementById('admin-chat-files');if(files)files.onchange=()=>{const label=document.getElementById('admin-chat-file-label');if(label)label.textContent=files.files.length?'เลือกแล้ว '+files.files.length+' ไฟล์':'สูงสุด 5 ไฟล์ · 10 MB/ไฟล์'};
 const box=document.getElementById('admin-chat-messages');if(box)box.scrollTop=box.scrollHeight;
 if(active){if(conversation?.unread_count>0)markAdminChatRead(thread.id);startAdminChatPolling(thread.id)}else stopAdminChatPolling();
}
async function openAdminOrderChat(orderId){
 stopAdminChatPolling();
 try{const data=await api('/api/admin/chat/orders/'+encodeURIComponent(orderId));renderAdminChatModal(data)}
 catch(error){notify(error.message||'เปิดหน้าสนทนาไม่สำเร็จ')}
}
async function startAdminChat(orderId){
 try{
  const data=await api('/api/admin/chat/start',{method:'POST',body:JSON.stringify({order_id:orderId})});
  const current=adminChatData||{},next={...current,conversation:{thread:data.thread,messages:data.messages,typing:data.typing,unread_count:data.unread_count}};
  renderAdminChatModal(next);
  const box=document.getElementById('admin-chat-messages');if(box)box.scrollTop=box.scrollHeight;
 }catch(error){notify(error.message||'เริ่มการสนทนาไม่สำเร็จ')}
}
async function refreshAdminChat(threadId){
 if(!threadId||adminChatThreadId!==threadId)return;
 try{
  const data=await api('/api/admin/chat/threads/'+encodeURIComponent(threadId)),box=document.getElementById('admin-chat-messages');
  const nearBottom=box?box.scrollHeight-box.scrollTop-box.clientHeight<130:true;
  adminChatData={...(adminChatData||{}),conversation:data};
  if(box){box.innerHTML=chatMessagesHtml(data.messages,'admin');if(nearBottom)box.scrollTop=box.scrollHeight}
  const typing=document.getElementById('chat-typing-line');if(typing)typing.innerHTML=data.typing?.customer?'ลูกค้ากำลังพิมพ์ <span class="chat-typing-dots"><i></i><i></i><i></i></span>':'';
  if(data.unread_count>0)await markAdminChatRead(threadId);
  if(data.thread.status!=='active')stopAdminChatPolling();
 }catch(error){}
}
function startAdminChatPolling(threadId){
 stopAdminChatPolling();adminChatThreadId=threadId;refreshAdminChat(threadId);
 adminChatPolling=setInterval(()=>refreshAdminChat(threadId),2500);
}
async function markAdminChatRead(threadId){try{await api('/api/admin/chat/threads/'+encodeURIComponent(threadId)+'/read',{method:'POST',body:'{}'})}catch(error){}}
async function adminChatTypingChanged(){
 if(!document.getElementById('admin-chat-message')||!adminChatThreadId)return;
 const now=Date.now();
 if(now-adminChatTypingLastSent>2000){adminChatTypingLastSent=now;api('/api/admin/chat/threads/'+encodeURIComponent(adminChatThreadId)+'/typing',{method:'POST',body:JSON.stringify({typing:true})}).catch(()=>{})}
 if(adminChatTypingTimer)clearTimeout(adminChatTypingTimer);
 adminChatTypingTimer=setTimeout(()=>api('/api/admin/chat/threads/'+encodeURIComponent(adminChatThreadId)+'/typing',{method:'POST',body:JSON.stringify({typing:false})}).catch(()=>{}),3500);
}
async function sendAdminChatPayload(formData){
 if(!adminChatThreadId)return;
 try{
  await api('/api/admin/chat/threads/'+encodeURIComponent(adminChatThreadId)+'/messages',{method:'POST',body:formData});
  const input=document.getElementById('admin-chat-message');if(input)input.value='';
  const files=document.getElementById('admin-chat-files');if(files)files.value='';
  const label=document.getElementById('admin-chat-file-label');if(label)label.textContent='สูงสุด 5 ไฟล์ · 10 MB/ไฟล์';
  await api('/api/admin/chat/threads/'+encodeURIComponent(adminChatThreadId)+'/typing',{method:'POST',body:JSON.stringify({typing:false})}).catch(()=>{});
  await refreshAdminChat(adminChatThreadId);
 }catch(error){notify(error.message||'ส่งข้อความไม่สำเร็จ')}
}
async function sendAdminChatMessage(){
 const input=document.getElementById('admin-chat-message'),files=document.getElementById('admin-chat-files');
 const content=String(input?.value||'').trim(),selected=Array.from(files?.files||[]);
 if(!content&&!selected.length){notify('กรุณาพิมพ์ข้อความหรือแนบไฟล์ก่อนส่ง');return}
 if(selected.length>5){notify('แนบไฟล์ได้สูงสุด 5 ไฟล์');return}
 let total=0;for(const file of selected){total+=file.size;if(file.size>10*1024*1024||total>25*1024*1024){notify('ไฟล์แต่ละไฟล์ไม่เกิน 10 MB และรวมไม่เกิน 25 MB');return}}
 const form=new FormData();form.append('message',content);for(const file of selected)form.append('files',file);
 await sendAdminChatPayload(form);
}
async function sendAdminChatOrder(){
 const select=document.getElementById('admin-chat-order-select'),orderId=select?.value;
 if(!orderId){notify('กรุณาเลือกคำสั่งซื้อก่อน');return}
 const form=new FormData();form.append('order_id',orderId);await sendAdminChatPayload(form);
}
function confirmEndAdminChat(){
 if(!adminChatThreadId)return;
 showModal('<h2>จบการสนทนา</h2><p class="modal-desc">เมื่อจบการสนทนาแล้ว ร้านค้าและลูกค้าจะไม่สามารถส่งข้อความใหม่ได้ แต่ยังเปิดอ่านประวัติเดิมได้</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="openAdminOrderChat(&quot;'+esc(adminChatData?.order?.id||'')+'&quot;)">กลับ</button><button class="btn btn-primary" style="flex:1" onclick="endAdminChatNow()">จบการสนทนา</button></div>');
}
async function endAdminChatNow(){
 const threadId=adminChatThreadId,orderId=adminChatData?.order?.id;if(!threadId)return;
 try{await api('/api/admin/chat/threads/'+encodeURIComponent(threadId)+'/end',{method:'POST',body:'{}'});stopAdminChatPolling();notify('จบการสนทนาแล้ว');await openAdminOrderChat(orderId)}
 catch(error){notify(error.message||'จบการสนทนาไม่สำเร็จ')}
}


async function messagesPage(params={}){
 stopCustomerChatPolling();
 if(!state.user){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty">กรุณาเข้าสู่ระบบเพื่อดูข้อความจากร้านค้า<button class="btn btn-primary" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</button></div></div></div>';return}
 app.innerHTML='<div class="page-shell chat-page"><div class="wrap"><div class="section-head"><div><div class="section-kicker">CUSTOMER SUPPORT</div><h2>ข้อความกับร้านค้า</h2><p class="section-sub">ประวัติการสนทนาและการติดต่อทีมงาน CREAMYU</p></div></div><div class="chat-page-layout"><div class="chat-page-history" id="customer-chat-history"></div><div id="customer-chat-content"><div class="chat-empty">กำลังโหลดข้อความ...</div></div></div></div></div>';
 try{
  const data=await api('/api/chat/me'),threads=data.threads||[];
  if(!threads.length){
   document.getElementById('customer-chat-history').innerHTML='';
   document.getElementById('customer-chat-content').innerHTML='<div class="chat-shell" style="height:340px"><div class="chat-empty"><i class="fa-regular fa-comments" style="font-size:34px;display:block;margin-bottom:10px;color:#c6abc9"></i>ขณะนี้ยังไม่มีการสนทนาจากร้านค้า<br><span class="help">เมื่อร้านค้าเริ่มการสนทนา ข้อความจะปรากฏที่นี่</span></div></div>';
   return;
  }
  const queryThread=String(params.threadId||new URLSearchParams(location.search).get('thread')||'');
  const selected=threads.find(item=>item.id===queryThread)||threads.find(item=>item.status==='active')||threads[0];
  renderCustomerChatHistory(threads,selected.id);
  await openCustomerChatThread(selected.id,false);
 }catch(error){
  const box=document.getElementById('customer-chat-content');if(box)box.innerHTML='<div class="chat-empty">ไม่สามารถโหลดข้อความได้: '+esc(error.message)+'</div>';
 }
}
function renderCustomerChatHistory(threads,selectedId){
 const box=document.getElementById('customer-chat-history');if(!box)return;
 box.innerHTML=(threads||[]).map(thread=>'<button class="chat-history-chip '+(thread.id===selectedId?'active':'')+'" onclick="openCustomerChatThread(&quot;'+esc(thread.id)+'&quot;,true)">'+(thread.status==='active'?'กำลังสนทนา':'ประวัติ')+' · '+esc(chatThaiTime(thread.last_message_at))+(Number(thread.unread_count||0)?' · <span class="chat-unread-count">'+Number(thread.unread_count)+'</span>':'')+'</button>').join('');
}
async function openCustomerChatThread(threadId,navigate){
 stopCustomerChatPolling();customerChatThreadId=threadId;
 try{
  const data=await api('/api/chat/threads/'+encodeURIComponent(threadId));
  customerChatData=data;
  if(navigate)history.pushState({page:'messages',params:{threadId}},'','/messages?thread='+encodeURIComponent(threadId));
  renderCustomerChatThread(data);
  if(data.unread_count>0)markCustomerChatRead(threadId);
  if(data.thread.status==='active')startCustomerChatPolling(threadId);
 }catch(error){notify(error.message||'เปิดการสนทนาไม่สำเร็จ')}
}
function renderCustomerChatThread(data){
 const box=document.getElementById('customer-chat-content');if(!box)return;
 const thread=data.thread||{},active=thread.status==='active';
 box.innerHTML='<div class="chat-header"><span class="chat-avatar"><i class="fa-solid fa-headset"></i></span><div class="chat-header-info"><strong>ทีมงาน CREAMYU</strong><small>'+esc(active?'กำลังสนทนากับคุณ':'ประวัติการสนทนา')+' · เริ่ม '+esc(chatThaiTime(thread.started_at))+'</small></div>'+(active?'<span class="chat-status-pill"><i class="chat-status-dot"></i> กำลังสนทนา</span>':'<span class="chat-status-pill closed">จบการสนทนาแล้ว</span>')+'</div><div class="chat-shell"><div class="chat-messages" id="customer-chat-messages">'+chatMessagesHtml(data.messages,'customer')+'</div>'+chatTypingHtml(!!data.typing?.admin,'ร้านค้า')+'</div>'+(active?'<div class="chat-composer"><textarea id="customer-chat-message" maxlength="3000" placeholder="พิมพ์ข้อความถึงทีมงาน..." oninput="customerChatTypingChanged()"></textarea><div class="chat-composer-actions"><div><label class="chat-file-label" for="customer-chat-files"><i class="fa-solid fa-paperclip"></i> แนบรูป / ไฟล์</label><input class="chat-file-input" id="customer-chat-files" type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip"><span class="help" id="customer-chat-file-label" style="margin-left:7px">สูงสุด 5 ไฟล์ · 10 MB/ไฟล์</span></div><button class="btn btn-primary btn-small" onclick="sendCustomerChatMessage()"><i class="fa-solid fa-paper-plane"></i> ส่งข้อความ</button></div></div>':'<div class="chat-ended-note">ร้านค้าจบการสนทนาแล้ว · คุณสามารถเปิดอ่านประวัติเดิมได้ แต่ไม่สามารถส่งข้อความเพิ่ม</div>');
 const files=document.getElementById('customer-chat-files');if(files)files.onchange=()=>{const label=document.getElementById('customer-chat-file-label');if(label)label.textContent=files.files.length?'เลือกแล้ว '+files.files.length+' ไฟล์':'สูงสุด 5 ไฟล์ · 10 MB/ไฟล์'};
 const messages=document.getElementById('customer-chat-messages');if(messages)messages.scrollTop=messages.scrollHeight;
}
async function refreshCustomerChat(threadId){
 if(!threadId||customerChatThreadId!==threadId)return;
 try{
  const data=await api('/api/chat/threads/'+encodeURIComponent(threadId)),box=document.getElementById('customer-chat-messages');
  const nearBottom=box?box.scrollHeight-box.scrollTop-box.clientHeight<130:true;
  customerChatData=data;
  if(box){box.innerHTML=chatMessagesHtml(data.messages,'customer');if(nearBottom)box.scrollTop=box.scrollHeight}
  const typing=document.getElementById('chat-typing-line');if(typing)typing.innerHTML=data.typing?.admin?'ร้านค้ากำลังพิมพ์ <span class="chat-typing-dots"><i></i><i></i><i></i></span>':'';
  if(data.unread_count>0)await markCustomerChatRead(threadId);
  if(data.thread.status!=='active'){stopCustomerChatPolling();renderCustomerChatThread(data)}
 }catch(error){}
}
function startCustomerChatPolling(threadId){
 if(customerChatPolling){clearInterval(customerChatPolling);customerChatPolling=null}
 customerChatThreadId=threadId;customerChatPolling=setInterval(()=>refreshCustomerChat(threadId),2500);
}
async function markCustomerChatRead(threadId){
 try{await api('/api/chat/threads/'+encodeURIComponent(threadId)+'/read',{method:'POST',body:'{}'})}catch(error){}
}
async function customerChatTypingChanged(){
 if(!customerChatThreadId)return;
 const now=Date.now();
 if(now-customerChatTypingLastSent>2000){
  customerChatTypingLastSent=now;
  api('/api/chat/threads/'+encodeURIComponent(customerChatThreadId)+'/typing',{method:'POST',body:JSON.stringify({typing:true})}).catch(()=>{});
 }
 if(customerChatTypingTimer)clearTimeout(customerChatTypingTimer);
 customerChatTypingTimer=setTimeout(()=>api('/api/chat/threads/'+encodeURIComponent(customerChatThreadId)+'/typing',{method:'POST',body:JSON.stringify({typing:false})}).catch(()=>{}),3500);
}
async function sendCustomerChatMessage(){
 const input=document.getElementById('customer-chat-message'),files=document.getElementById('customer-chat-files');
 const content=String(input?.value||'').trim(),selected=Array.from(files?.files||[]);
 if(!content&&!selected.length){notify('กรุณาพิมพ์ข้อความหรือแนบไฟล์ก่อนส่ง');return}
 if(selected.length>5){notify('แนบไฟล์ได้สูงสุด 5 ไฟล์');return}
 let total=0;for(const file of selected){total+=file.size;if(file.size>10*1024*1024||total>25*1024*1024){notify('ไฟล์แต่ละไฟล์ไม่เกิน 10 MB และรวมไม่เกิน 25 MB');return}}
 const form=new FormData();form.append('message',content);for(const file of selected)form.append('files',file);
 try{
  await api('/api/chat/threads/'+encodeURIComponent(customerChatThreadId)+'/messages',{method:'POST',body:form});
  input.value='';files.value='';
  const label=document.getElementById('customer-chat-file-label');if(label)label.textContent='สูงสุด 5 ไฟล์ · 10 MB/ไฟล์';
  await refreshCustomerChat(customerChatThreadId);
 }catch(error){notify(error.message||'ส่งข้อความไม่สำเร็จ')}
}

async function loadAdminOrders(){
 const box=document.getElementById('admin-orders-table'); if(!box)return;
 try {
  if(adminAccess.is_owner&&!legacyPlayerDataSecureChecked){
   try{const secured=await api('/api/admin/player-data/secure-legacy',{method:'POST',body:'{}'});legacyPlayerDataSecureChecked=true;if(secured.secured>0)notify('เข้ารหัสข้อมูลผู้เล่นเดิมแล้ว '+secured.secured+' รายการ','อัปเดตความปลอดภัยสำเร็จ');}
   catch(error){notify('ไม่สามารถเข้ารหัสข้อมูลผู้เล่นเก่าได้: '+error.message,'โปรดตรวจสอบการตั้งค่าความปลอดภัย');}
  }
  const d=await api('/api/admin/orders');
  box.innerHTML=d.orders.length?'<div class="table-wrap"><table class="data-table"><thead><tr><th>เลขออเดอร์</th><th>ลูกค้า</th><th>รายการ</th><th>ยอด</th><th>ชำระเงิน</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>'+
   d.orders.map(o=>'<tr><td><strong>'+esc(o.order_no)+'</strong></td><td><strong>'+esc(o.username)+'</strong><div class="help" style="margin-top:5px">'+esc(adminThaiDate(o.created_at))+'</div></td><td><strong>'+esc(o.game_name_snapshot)+'</strong><br><strong>'+esc(o.package_name_snapshot)+'</strong><br><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><strong>UID: '+esc(o.player_id||"—")+'</strong>'+(o.player_id?'<button type="button" class="btn btn-soft btn-small" style="padding:4px 7px" title="คัดลอก UID" aria-label="คัดลอก UID" data-copy-value="'+esc(o.player_id)+'" data-copy-label="UID" onclick="copyPaymentValue(this.dataset.copyValue,this.dataset.copyLabel)"><i class="fa-regular fa-copy"></i></button>':'')+'</div></td><td><strong>'+money(o.total_satang)+'</strong></td><td><span class="status '+(o.payment_status==='approved'?'ok':o.payment_status==='rejected'?'bad':'pending')+'">'+esc(statusText(o.payment_status))+'</span></td><td>'+esc(statusText(o.order_status))+'</td><td><div style="display:flex;gap:5px;flex-wrap:wrap">'+adminOrderActions(o)+'</div></td></tr>').join('')+
   '</tbody></table></div>':'<div class="empty">ยังไม่มีคำสั่งซื้อ</div>';
 } catch(e){box.innerHTML='<div class="empty">ไม่สามารถโหลดรายการออเดอร์ได้</div>'}
}
async function reviewSlip(id){try{const d=await api('/api/admin/orders/'+encodeURIComponent(id)+'/slip');showModal('<h2>หลักฐานการชำระเงิน</h2><p class="modal-desc">ตรวจสอบสลิปก่อนอนุมัติ</p><img class="slip-preview" src="'+d.url+'" alt="หลักฐานการชำระเงิน"><p class="help">ออเดอร์: '+esc(d.order_no)+' · ยอด '+money(d.amount_satang)+'</p><div style="display:flex;gap:8px;margin-top:15px"><button class="btn btn-primary" data-admin-permission="orders.review_payment" onclick="reviewPayment(&quot;'+esc(id)+'&quot;,&quot;approve&quot;);closeModal()">อนุมัติการชำระเงิน</button><button class="btn btn-danger" data-admin-permission="orders.review_payment" onclick="reviewPayment(&quot;'+esc(id)+'&quot;,&quot;reject&quot;);closeModal()">ปฏิเสธ</button></div>')}catch(e){notify(e.message)}}
async function reviewPayment(id,action){
 try{
  await api('/api/admin/orders/'+encodeURIComponent(id)+'/payment',{method:'PATCH',body:JSON.stringify({action})});
  if(action==='approve'){
   const list=await api('/api/admin/orders');
   const order=list.orders.find(x=>x.id===id);
   if(order && order.provider==='24term'){
    try{
     await api('/api/admin/orders/'+encodeURIComponent(id)+'/24term',{method:'POST',body:'{}'});
     notify('อนุมัติการชำระเงินแล้ว และส่งคำสั่งเติมเกมไปยัง 24Term แล้ว');
    }catch(e){
     notify('อนุมัติการชำระเงินแล้ว แต่ยังส่งคำสั่งเติมเกมไม่สำเร็จ กรุณาตรวจสอบออเดอร์ในหลังบ้าน');
    }
   }else notify('อนุมัติการชำระเงินแล้ว');
  }else notify('ปฏิเสธหลักฐานการชำระเงินแล้ว');
  loadAdminOrders();loadAdminData();
 }catch(e){notify(e.message)}
}
async function sendTopup(id){try{await api('/api/admin/orders/'+encodeURIComponent(id)+'/24term',{method:'POST',body:'{}'});notify('ส่งคำสั่งไปยังระบบเติมเกมแล้ว กรุณาตรวจสอบสถานะอีกครั้ง');loadAdminOrders()}catch(e){notify(e.message)}}
async function manualComplete(id){try{await api('/api/admin/orders/'+encodeURIComponent(id)+'/fulfillment',{method:'PATCH',body:JSON.stringify({status:'completed'})});notify('บันทึกสถานะเติมสำเร็จแล้ว');loadAdminOrders();loadAdminData()}catch(e){notify(e.message)}}
function manualFail(id){showModal('<h2>ยืนยันว่าเติมเกมไม่สำเร็จ</h2><p class="modal-desc">บันทึกหมายเหตุสำหรับใช้ตรวจสอบย้อนหลัง (ไม่บังคับ)</p><div class="field"><label>หมายเหตุ</label><textarea id="manual-fail-note" placeholder="ระบุสาเหตุหรือรายละเอียดเพิ่มเติม"></textarea></div><button class="btn btn-danger" style="width:100%" onclick="confirmManualFail(&quot;'+esc(id)+'&quot;)">ยืนยันสถานะเติมไม่สำเร็จ</button>')}
async function confirmManualFail(id){const note=document.getElementById('manual-fail-note').value;try{await api('/api/admin/orders/'+encodeURIComponent(id)+'/fulfillment',{method:'PATCH',body:JSON.stringify({status:'failed',note})});closeModal();notify('บันทึกสถานะเติมไม่สำเร็จแล้ว');loadAdminOrders();loadAdminData()}catch(e){notify(e.message)}}
async function checkTopupStatus(id){try{const d=await api('/api/admin/orders/'+encodeURIComponent(id)+'/24term/status',{method:'POST',body:'{}'});notify('สถานะจาก 24Term: '+(d.provider_status||'กำลังดำเนินการ'));loadAdminOrders();loadAdminData()}catch(e){notify(e.message)}}
async function loadAdminGames(){const box=document.getElementById('admin-games-list');if(!box)return;try{const d=await api('/api/admin/games');box.innerHTML=d.games.map(g=>'<div class="contact-card admin-game-row" style="margin-bottom:9px;padding:14px;align-items:center"><div class="admin-game-info"><div class="admin-game-thumb">'+(g.image_url?'<img src="'+esc(g.image_url)+'" alt="'+esc(g.name)+'">':'<span aria-label="ไม่มีรูปปก"><i class="fa-solid fa-gamepad"></i></span>')+'</div><div style="min-width:0;flex:1"><strong>'+esc(g.name)+'</strong><div class="help">'+esc(g.slug)+' · '+(g.is_active?'เปิดขาย':'ปิดขาย')+'</div></div></div><div class="admin-game-actions"><button class="btn btn-soft btn-small" data-admin-permission="games.edit" onclick="gameEditor(&quot;'+esc(g.id)+'&quot;)">แก้ไข</button><button class="btn btn-outline btn-small" data-admin-permission="games.packages.view" onclick="managePackages(this.dataset.id,this.dataset.name)" data-id="'+esc(g.id)+'" data-name="'+esc(g.name)+'">แพ็กเกจ</button><button class="btn btn-outline btn-small" data-admin-permission="games.fields.view" onclick="manageGameFields(this.dataset.id,this.dataset.name)" data-id="'+esc(g.id)+'" data-name="'+esc(g.name)+'">ฟิลด์ผู้เล่น</button><button class="btn btn-danger btn-small" data-admin-permission="games.delete" onclick="confirmDeleteGame(this.dataset.id,this.dataset.name)" data-id="'+esc(g.id)+'" data-name="'+esc(g.name)+'"><i class="fa-solid fa-trash"></i> ลบเกม</button></div></div>').join('')}catch(e){box.textContent='โหลดข้อมูลไม่ได้'}}
async function gameEditor(id){
 let g={name:'',slug:'',description:'',package_description:'เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม',image_url:'',is_featured:0,is_active:1,card_style:'standard',card_image_fit:'cover',card_image_ratio:'16/9',card_image_position:'center',card_radius:20,card_image_radius:15};
 if(id){g=(await api('/api/admin/games')).games.find(x=>x.id===id)||g}
 g.card_style=g.card_style||'standard';
 g.card_image_fit=g.card_image_fit||'cover';
 g.card_image_ratio=g.card_image_ratio||'16/9';
 g.card_image_position=g.card_image_position||'center';
 g.card_radius=Number(g.card_radius||20);
 g.card_image_radius=Number(g.card_image_radius||15);
 game24TermImport=null;
 showModal('<h2>'+(id?'แก้ไขเกม':'เพิ่มเกม')+'</h2>'+
  (id?'':'<div class="panel-card" style="padding:14px;margin:0 0 14px"><strong>เชื่อมข้อมูลจาก 24Term</strong><p class="help">เลือกเกมจากผู้ให้บริการ เพื่อเติมชื่อและรายละเอียด พร้อมนำเข้าแพ็กเกจได้ในครั้งเดียว</p><button type="button" class="btn btn-soft btn-small" onclick="open24TermGamePicker()"><i class="fa-solid fa-cloud-arrow-down"></i> ดึงข้อมูลจาก 24Term</button><div id="game-24term-picker" style="margin-top:10px"></div></div>')+
  '<form id="game-form"><div class="field"><label>ชื่อเกม</label><input name="name" required value="'+esc(g.name)+'"></div><div class="field"><label>รหัส URL (slug)</label><input name="slug" required value="'+esc(g.slug)+'"></div><div class="field"><label>รายละเอียด</label><input name="description" value="'+esc(g.description)+'"></div><div class="field"><label>คำอธิบายใต้ชื่อเกมในหน้าต่างเลือกแพ็กเกจ</label><textarea name="package_description" maxlength="300" rows="3" placeholder="ข้อความที่แสดงใต้ชื่อเกมเมื่อผู้ซื้อเลือกแพ็กเกจ">'+esc(g.package_description||'เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม')+'</textarea><span class="help">แก้ไขข้อความนี้ได้แยกเป็นรายเกม โดยไม่กระทบรายละเอียดบนการ์ดเกม</span></div>'+
  '<div class="field"><label>เลือกรูปภาพจากเครื่อง</label><input id="game-image-file" name="image_file" type="file" accept="image/png,image/jpeg,image/webp"><div id="game-image-preview">'+(g.image_url?'<img class="slip-preview" src="'+esc(g.image_url)+'" alt="ภาพเกม">':'')+'</div><span class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB</span></div>'+
  '<div class="panel-card" style="padding:14px;margin:14px 0"><h3 style="margin:0 0 5px">ปรับแต่งการ์ดเกม</h3><p class="help">ตั้งค่ารูปแบบการ์ดและการแสดงภาพแยกเป็นรายเกม พร้อมดูตัวอย่างก่อนบันทึก</p>'+
  '<div class="field"><label>รูปแบบการ์ด</label><select name="card_style"><option value="standard" '+(g.card_style==='standard'?'selected':'')+'>มาตรฐาน</option><option value="soft" '+(g.card_style==='soft'?'selected':'')+'>พาสเทล</option><option value="contrast" '+(g.card_style==='contrast'?'selected':'')+'>ม่วงอ่อน</option></select></div>'+
  '<div class="field"><label>การแสดงรูปภาพ</label><select name="card_image_fit"><option value="cover" '+(g.card_image_fit==='cover'?'selected':'')+'>เต็มกรอบ (อาจตัดขอบภาพ)</option><option value="contain" '+(g.card_image_fit==='contain'?'selected':'')+'>พอดีทั้งภาพ (ไม่ตัดขอบ)</option></select></div>'+
  '<div class="field"><label>สัดส่วนกรอบรูป</label><select name="card_image_ratio"><option value="16/9" '+(g.card_image_ratio==='16/9'?'selected':'')+'>แนวนอน 16:9</option><option value="4/3" '+(g.card_image_ratio==='4/3'?'selected':'')+'>แนวนอน 4:3</option><option value="3/2" '+(g.card_image_ratio==='3/2'?'selected':'')+'>แนวนอน 3:2</option><option value="1/1" '+(g.card_image_ratio==='1/1'?'selected':'')+'>สี่เหลี่ยม 1:1</option></select></div>'+
  '<div class="field"><label>ตำแหน่งรูปภาพ</label><select name="card_image_position"><option value="center" '+(g.card_image_position==='center'?'selected':'')+'>กึ่งกลาง</option><option value="top" '+(g.card_image_position==='top'?'selected':'')+'>ด้านบน</option><option value="bottom" '+(g.card_image_position==='bottom'?'selected':'')+'>ด้านล่าง</option><option value="left" '+(g.card_image_position==='left'?'selected':'')+'>ด้านซ้าย</option><option value="right" '+(g.card_image_position==='right'?'selected':'')+'>ด้านขวา</option></select></div>'+
  '<div class="field"><label>ความโค้งของการ์ด</label><select name="card_radius"><option value="12" '+(g.card_radius===12?'selected':'')+'>12 px</option><option value="16" '+(g.card_radius===16?'selected':'')+'>16 px</option><option value="20" '+(g.card_radius===20?'selected':'')+'>20 px</option><option value="24" '+(g.card_radius===24?'selected':'')+'>24 px</option><option value="28" '+(g.card_radius===28?'selected':'')+'>28 px</option></select></div>'+
  '<div class="field"><label>ความโค้งของรูปภาพ</label><select name="card_image_radius"><option value="8" '+(g.card_image_radius===8?'selected':'')+'>8 px</option><option value="12" '+(g.card_image_radius===12?'selected':'')+'>12 px</option><option value="16" '+(g.card_image_radius===16?'selected':'')+'>16 px</option><option value="20" '+(g.card_image_radius===20?'selected':'')+'>20 px</option></select></div>'+
  '<div id="game-card-preview"></div></div>'+
  '<div id="game-24term-summary" style="display:none" class="notice-box"></div><div class="field"><label class="check-line"><input type="checkbox" name="featured" '+(g.is_featured?'checked':'')+'> เกมยอดนิยม</label></div><label class="check-line"><input type="checkbox" name="active" '+(g.is_active?'checked':'')+'> เปิดแสดงบนเว็บไซต์</label><button class="btn btn-primary" style="width:100%">บันทึกเกม</button></form>');
 const gameForm=document.getElementById('game-form');
 document.getElementById('game-image-file').onchange=()=>{previewImageUpload('game-image-file','game-image-preview');updateGameCardPreview()};
 gameForm.addEventListener('input',updateGameCardPreview);
 gameForm.addEventListener('change',updateGameCardPreview);
 updateGameCardPreview();
 gameForm.onsubmit=async e=>{
  e.preventDefault();const f=new FormData(e.target);let imageUrl=g.image_url;
  if(f.get('image_file')?.size){try{imageUrl=(await uploadImageFile(f.get('image_file'))).url}catch(err){notify(err.message);return}}
  const body={name:f.get('name'),slug:f.get('slug'),description:f.get('description'),package_description:f.get('package_description'),image_url:imageUrl,is_featured:!!f.get('featured'),is_active:!!f.get('active'),
   card_style:f.get('card_style'),card_image_fit:f.get('card_image_fit'),card_image_ratio:f.get('card_image_ratio'),card_image_position:f.get('card_image_position'),card_radius:Number(f.get('card_radius')),card_image_radius:Number(f.get('card_image_radius'))};
  try{
   const saved=await api('/api/admin/games'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify(body)});
   let imported=0,failed=0;
   if(!id&&game24TermImport){
    const margin=Math.max(0,Number(document.getElementById('game-24term-margin')?.value||0));
    for(const pack of game24TermImport.packages){
     const cost=Math.round(Number(pack.price)*100);
     if(!Number.isFinite(cost)||cost<=0){failed++;continue}
     try{
      await api('/api/admin/games/'+encodeURIComponent(saved.id)+'/packages',{method:'POST',body:JSON.stringify({name:pack.name,detail:'นำเข้าจาก 24Term',retail_price_satang:cost+Math.round(margin*100),agent_price_satang:0,cost_satang:cost,provider:'24term',provider_product_code:game24TermImport.product.product_code,provider_package_id:pack.package_id,active:true})});
      imported++;
     }catch(err){failed++}
    }
   }
   game24TermImport=null;closeModal();loadAdminGames();
   notify(imported?'บันทึกเกมแล้ว · นำเข้าแพ็กเกจ '+imported+' รายการ'+(failed?' · ข้าม/ไม่สำเร็จ '+failed+' รายการ':''):'บันทึกข้อมูลเกมแล้ว');
  }catch(err){notify(err.message)}
 };
}

let packageManagerGameId='',packageManagerGameName='',packageManagerItems=[],packageReorderBusy=false;
async function managePackages(gameId,gameName){
 packageManagerGameId=gameId;packageManagerGameName=gameName;
 const d=await api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages');
 const box=document.getElementById('package-manager');if(!box)return;
 packageManagerItems=d.packages||[];
 box.innerHTML='<div class="panel-head"><h2>แพ็กเกจ: '+esc(gameName)+'</h2><button class="btn btn-primary btn-small" onclick="packageEditor(&quot;'+esc(gameId)+'&quot;)">เพิ่มแพ็กเกจ</button></div>'+
 (packageManagerItems.length?packageManagerItems.map((p,index)=>{
  const thumb=p.image_url?'<img src="'+esc(p.image_url)+'" alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy" onerror="this.style.display=\'none\'">':'';
  return '<div class="contact-card" style="margin-bottom:8px;padding:13px;align-items:center"><div style="display:flex;align-items:center;gap:5px;margin-right:9px;flex-shrink:0"><button type="button" class="btn btn-outline btn-small" style="min-width:34px;padding:7px 9px" title="เลื่อนแพ็กเกจขึ้น" aria-label="เลื่อนแพ็กเกจขึ้น" onclick="movePackage(&quot;'+esc(gameId)+'&quot;,&quot;'+esc(p.id)+'&quot;,-1)" '+(index===0?'disabled':'')+'><i class="fa-solid fa-arrow-up"></i></button><button type="button" class="btn btn-outline btn-small" style="min-width:34px;padding:7px 9px" title="เลื่อนแพ็กเกจลง" aria-label="เลื่อนแพ็กเกจลง" onclick="movePackage(&quot;'+esc(gameId)+'&quot;,&quot;'+esc(p.id)+'&quot;,1)" '+(index===packageManagerItems.length-1?'disabled':'')+'><i class="fa-solid fa-arrow-down"></i></button></div><span style="position:relative;display:grid;place-items:center;flex:0 0 46px;width:46px;height:46px;border-radius:12px;overflow:hidden;background:#f8eff8;color:#b18db5"><i class="fa-solid fa-box"></i>'+thumb+'</span><div style="min-width:0;flex:1"><strong>'+esc(p.name)+'</strong><div class="help"><i class="fa-solid fa-earth-asia"></i> '+esc(p.country_name||'ยังไม่ระบุประเทศ')+' · ราคาขาย '+money(p.retail_price_satang)+' · ราคาตัวแทน '+money(p.agent_price_satang)+' · '+(p.promo_active?'โปรโมชัน '+money(p.promo_price_satang)+' · ':'')+esc(p.provider)+'</div></div><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn btn-soft btn-small" onclick="packageEditor(this.dataset.gameId,this.dataset.packageId)" data-game-id="'+esc(gameId)+'" data-package-id="'+esc(p.id)+'">แก้ไข</button><button class="btn btn-danger btn-small" onclick="confirmDeletePackage(this.dataset.gameId,this.dataset.packageId,this.dataset.name)" data-game-id="'+esc(gameId)+'" data-package-id="'+esc(p.id)+'" data-name="'+esc(p.name)+'"><i class="fa-solid fa-trash"></i> ลบ</button></div></div>';
 }).join(''):'<div class="empty">ยังไม่มีแพ็กเกจ</div>');
}
async function movePackage(gameId,packageId,direction){
 if(packageReorderBusy)return;
 const reordered=packageManagerItems.slice();
 const from=reordered.findIndex(p=>p.id===packageId),to=from+Number(direction);
 if(from<0||to<0||to>=reordered.length)return;
 [reordered[from],reordered[to]]=[reordered[to],reordered[from]];
 packageReorderBusy=true;
 try{
  await api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages/reorder',{method:'PATCH',body:JSON.stringify({package_ids:reordered.map(p=>p.id)})});
  await managePackages(gameId,packageManagerGameName);
  notify('บันทึกลำดับแพ็กเกจแล้ว');
 }catch(error){
  notify(error.message||'ไม่สามารถเปลี่ยนลำดับแพ็กเกจได้');
  await managePackages(gameId,packageManagerGameName);
 }finally{
  packageReorderBusy=false;
 }
}

function confirmDeleteGame(id,name){
 showModal('<h2>ยืนยันการลบเกม</h2><p class="modal-desc">ต้องการลบเกม <strong>'+esc(name)+'</strong> ใช่หรือไม่<br>แพ็กเกจและฟิลด์ผู้เล่นของเกมนี้จะถูกลบไปด้วย หากยังไม่มีประวัติคำสั่งซื้อ</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="deleteGameNow(&quot;'+esc(id)+'&quot;)">ยืนยันลบเกม</button></div>');
}
async function deleteGameNow(id){
 try{await api('/api/admin/games/'+encodeURIComponent(id),{method:'DELETE'});closeModal();const panel=document.getElementById('package-manager');if(panel)panel.innerHTML='';await loadAdminGames();notify('ลบเกมเรียบร้อยแล้ว')}
 catch(e){notify(e.message)}
}
function confirmDeletePackage(gameId,id,name){
 showModal('<h2>ยืนยันการลบแพ็กเกจ</h2><p class="modal-desc">ต้องการลบแพ็กเกจ <strong>'+esc(name)+'</strong> ใช่หรือไม่<br>รายการนี้จะไม่แสดงให้ลูกค้าเลือกซื้ออีกต่อไป</p><div style="display:flex;gap:8px"><button class="btn btn-outline" style="flex:1" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" style="flex:1" onclick="deletePackageNow(&quot;'+esc(gameId)+'&quot;,&quot;'+esc(id)+'&quot;)">ยืนยันลบแพ็กเกจ</button></div>');
}
async function deletePackageNow(gameId,id){
 try{await api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages/'+encodeURIComponent(id),{method:'DELETE'});closeModal();await managePackages(gameId,packageManagerGameName);notify('ลบแพ็กเกจเรียบร้อยแล้ว')}
 catch(e){notify(e.message)}
}

function packageDateToLocal(value){if(!value)return '';const date=new Date(String(value).replace(' ','T')+'Z');if(!Number.isFinite(date.getTime()))return '';return new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16)}
function packageDateToUtc(value){if(!value)return null;const date=new Date(value);return Number.isFinite(date.getTime())?date.toISOString():null}
const PACKAGE_ICON_CATALOG=[['fa-solid fa-box','กล่อง'],['fa-solid fa-gift','ของขวัญ'],['fa-solid fa-gem','เพชร'],['fa-solid fa-coins','เหรียญ'],['fa-solid fa-sack-dollar','ถุงเงิน'],['fa-solid fa-wallet','กระเป๋าเงิน'],['fa-solid fa-credit-card','บัตร'],['fa-solid fa-money-bill-wave','ธนบัตร'],['fa-solid fa-ticket','ตั๋ว'],['fa-solid fa-tags','ป้ายราคา'],['fa-solid fa-star','ดาว'],['fa-solid fa-crown','มงกุฎ'],['fa-solid fa-trophy','ถ้วยรางวัล'],['fa-solid fa-medal','เหรียญรางวัล'],['fa-solid fa-heart','หัวใจ'],['fa-solid fa-fire','ไฟ'],['fa-solid fa-bolt','สายฟ้า'],['fa-solid fa-sparkles','ประกาย'],['fa-solid fa-gamepad','จอยเกม'],['fa-solid fa-dice','ลูกเต๋า'],['fa-solid fa-chess-knight','หมากรุก'],['fa-solid fa-dragon','มังกร'],['fa-solid fa-shield-halved','โล่'],['fa-solid fa-rocket','จรวด'],['fa-solid fa-plane','เครื่องบิน'],['fa-solid fa-car','รถยนต์'],['fa-solid fa-mobile-screen','มือถือ'],['fa-solid fa-laptop','แล็ปท็อป'],['fa-solid fa-headset','หูฟังเกม'],['fa-solid fa-key','กุญแจ'],['fa-solid fa-lock','ล็อก'],['fa-solid fa-user','ผู้ใช้'],['fa-solid fa-users','กลุ่มผู้ใช้'],['fa-solid fa-bell','กระดิ่ง'],['fa-solid fa-envelope','จดหมาย'],['fa-solid fa-camera','กล้อง'],['fa-solid fa-image','รูปภาพ'],['fa-solid fa-music','เพลง'],['fa-solid fa-film','ภาพยนตร์'],['fa-solid fa-book','หนังสือ'],['fa-solid fa-cube','ลูกบาศก์'],['fa-solid fa-cubes','หลายชิ้น'],['fa-solid fa-circle-check','สำเร็จ'],['fa-solid fa-circle-plus','เพิ่ม'],['fa-solid fa-bag-shopping','ถุงช้อปปิ้ง'],['fa-solid fa-cart-shopping','รถเข็น'],['fa-solid fa-store','ร้านค้า'],['fa-solid fa-percent','เปอร์เซ็นต์'],['fa-solid fa-clock','เวลา'],['fa-solid fa-calendar','ปฏิทิน'],['fa-solid fa-gauge-high','ความเร็ว'],['fa-solid fa-wand-magic-sparkles','เวทมนตร์'],['fa-solid fa-cloud','คลาวด์'],['fa-solid fa-globe','โลก'],['fa-solid fa-flag','ธง'],['fa-solid fa-thumbs-up','ถูกใจ'],['fa-solid fa-hand-holding-heart','สนับสนุน'],['fa-solid fa-moon','พระจันทร์'],['fa-solid fa-sun','พระอาทิตย์'],['fa-solid fa-leaf','ใบไม้'],['fa-solid fa-paw','อุ้งเท้า'],['fa-solid fa-cat','แมว'],['fa-solid fa-ghost','ผี'],['fa-solid fa-skull','หัวกะโหลก'],['fa-solid fa-circle-question','ช่วยเหลือ']];
function renderPackageIconLibrary(filter=''){const root=document.getElementById('package-icon-library');if(!root)return;const q=String(filter||'').trim().toLowerCase(),current=document.querySelector('#package-form [name="image_url"]')?.value||'';root.innerHTML=PACKAGE_ICON_CATALOG.filter(([icon,label])=>!q||(icon+' '+label).toLowerCase().includes(q)).map(([icon,label])=>'<button type="button" class="package-icon-choice '+(current==='icon:'+icon?'active':'')+'" data-icon-value="icon:'+icon+'" onclick="selectPackageIcon(\''+icon+'\')"><i class="'+icon+'"></i><span>'+label+'</span></button>').join('')||'<div class="help">ไม่พบไอคอนที่ค้นหา</div>'}
function filterPackageIcons(value){renderPackageIconLibrary(value)}
function selectPackageIcon(icon){const hidden=document.querySelector('#package-form [name="image_url"]'),file=document.getElementById('package-image-file');if(hidden)hidden.value='icon:'+icon;if(file)file.value='';renderPackageImagePreview('icon:'+icon);}
function updatePackageIconSize(value){
 const size=Math.max(28,Math.min(100,Number(value)||46)),label=document.getElementById('package-icon-size-value'),preview=document.getElementById('package-image-preview');
 if(label)label.textContent=size+' px';
 if(preview){const child=preview.firstElementChild;if(child){child.style.width=size+'px';child.style.height=size+'px';child.style.maxWidth='100%';child.style.maxHeight='100%';child.style.fontSize=Math.round(size*.48)+'px';child.style.objectFit='contain';}}
}
function renderPackageImagePreview(url){
 const preview=document.getElementById('package-image-preview');if(!preview)return;
 const size=Math.max(28,Math.min(100,Number(document.getElementById('package-icon-size')?.value)||46));
 preview.innerHTML=url?(url.startsWith('icon:')?'<i class="'+esc(url.slice(5))+'" style="font-size:'+Math.round(size*.48)+'px"></i>':'<img src="'+esc(url)+'" alt="" style="width:'+size+'px;height:'+size+'px;max-width:100%;max-height:100%;object-fit:contain">'):'<i class="fa-regular fa-image" style="font-size:'+Math.round(size*.48)+'px"></i>';
 document.querySelectorAll('.package-icon-choice').forEach(button=>button.classList.toggle('active',button.dataset.iconValue===url));
}
async function uploadPackageImage(){
 const input=document.getElementById('package-image-file'),file=input?.files?.[0];
 if(!file)return;
 if(file.size<1||file.size>5*1024*1024){notify('รูปภาพต้องมีขนาดไม่เกิน 5 MB');input.value='';return}
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)){notify('รองรับเฉพาะ JPG, PNG หรือ WEBP');input.value='';return}
 const form=new FormData();form.append('file',file);
 const preview=document.getElementById('package-image-preview');
 if(preview)preview.innerHTML='<span class="help">กำลังอัปโหลด...</span>';
 try{
  const result=await api('/api/admin/package-images',{method:'POST',body:form});
  const hidden=document.querySelector('#package-form [name="image_url"]');
  if(hidden)hidden.value=result.url||'';
  renderPackageImagePreview(result.url||'');
  input.value='';
  notify('อัปโหลดรูปแพ็กเกจแล้ว');
 }catch(error){
  const hidden=document.querySelector('#package-form [name="image_url"]');
  renderPackageImagePreview(hidden?.value||'');
  input.value='';
  notify(error.message||'อัปโหลดรูปแพ็กเกจไม่สำเร็จ');
 }
}
function clearPackageImage(){
 const hidden=document.querySelector('#package-form [name="image_url"]'),input=document.getElementById('package-image-file');
 if(hidden)hidden.value='';
 if(input)input.value='';
 renderPackageImagePreview('');
}
async function packageEditor(gameId,id){
 let p={name:'',detail:'',image_url:'',icon_size_px:46,country_id:'',retail_price_satang:0,agent_price_satang:0,cost_satang:0,promo_price_satang:null,promo_active:0,promo_starts_at:'',promo_ends_at:'',provider:'manual',provider_product_code:'',provider_package_id:'',active:1};
 let countries=[];
 const [packageData,countryData]=await Promise.all([
  api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages'),
  api('/api/admin/games/'+encodeURIComponent(gameId)+'/countries')
 ]);
 if(id)p=packageData.packages.find(x=>x.id===id)||p;
 countries=countryData.countries||[];
 const defaultCountry=countries.find(x=>x.country_code==='TH')||countries[0];
 if(!p.country_id&&defaultCountry)p.country_id=defaultCountry.id;
 const countryOptions=countries.map(c=>'<option value="'+esc(c.id)+'" '+(p.country_id===c.id?'selected':'')+'>'+esc(c.name)+'</option>').join('');
 showModal('<h2>'+(id?'แก้ไขแพ็กเกจ':'เพิ่มแพ็กเกจ')+'</h2><form id="package-form"><div class="panel-card" style="padding:13px;margin:0 0 13px"><strong>ดึงข้อมูลแพ็กเกจจาก 24Term</strong><p class="help">เลือกเกมและแพ็กเกจจากผู้ให้บริการ เพื่อเติมชื่อ ราคา และรหัสอ้างอิงอัตโนมัติ</p><button type="button" class="btn btn-soft btn-small" onclick="open24TermPackagePicker()"><i class="fa-solid fa-cloud-arrow-down"></i> ดึงข้อมูลจาก 24Term</button><div id="package-24term-picker" style="margin-top:10px"></div></div><div class="field"><label>ชื่อแพ็กเกจ</label><input name="name" required value="'+esc(p.name)+'"></div><div class="field"><label>รายละเอียด</label><input name="detail" value="'+esc(p.detail)+'"></div><div class="field"><label>ไอคอนแพ็กเกจ</label><p class="help">เลือกจากคลังไอคอนกว่า 60 แบบ หรืออัปโหลดภาพของร้านเอง</p><div id="package-image-preview" class="package-icon-preview">'+(p.image_url?(p.image_url.startsWith('icon:')?'<i class="'+esc(p.image_url.slice(5))+'"></i>':'<img src="'+esc(p.image_url)+'" alt="">'):'<i class="fa-regular fa-image"></i>')+'</div><input type="hidden" name="image_url" value="'+esc(p.image_url||'')+'"><input id="package-icon-search" type="search" placeholder="ค้นหาไอคอน เช่น เพชร กล่อง เกม" oninput="filterPackageIcons(this.value)" style="margin-top:10px"><div id="package-icon-library" class="package-icon-library"></div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px"><input type="file" id="package-image-file" accept="image/jpeg,image/png,image/webp" onchange="uploadPackageImage()"><button type="button" class="btn btn-outline btn-small" onclick="clearPackageImage()">ล้างไอคอน</button></div><div class="help">รองรับ JPG, PNG, WEBP ขนาดไม่เกิน 5 MB</div><div class="field" style="margin-top:12px"><label>ขนาดไอคอน <strong id="package-icon-size-value">'+Number(p.icon_size_px||46)+' px</strong></label><input id="package-icon-size" name="icon_size_px" type="range" min="28" max="100" step="2" value="'+Number(p.icon_size_px||46)+'" oninput="updatePackageIconSize(this.value)"><span class="help">ปรับขนาดไอคอนที่แสดงในรายการแพ็กเกจ (28–100 px)</span></div></div></div></div><div class="field"><label>ประเทศ / เซิร์ฟเวอร์</label><div style="display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr) minmax(0,.85fr);gap:8px;align-items:stretch"><select name="country_id" id="package-country" required style="min-width:0">'+countryOptions+'</select><button type="button" class="btn btn-soft" style="min-width:0;padding:10px 8px" onclick="togglePackageCountryAdd()"><i class="fa-solid fa-plus"></i> เพิ่มประเทศ</button><button type="button" id="package-country-delete" class="btn btn-danger" style="min-width:0;padding:10px 8px" '+(countries.length<=1?'disabled title="ต้องมีประเทศอย่างน้อย 1 รายการ"':'')+'><i class="fa-solid fa-trash"></i> ลบประเทศ</button></div><div id="package-country-add" class="panel-card" style="display:none;padding:12px;margin-top:9px"><label class="help" for="package-country-new">ชื่อประเทศใหม่</label><div style="display:flex;gap:8px"><input id="package-country-new" maxlength="80" placeholder="เช่น อินโดนีเซีย" style="flex:1;min-width:0"><button type="button" class="btn btn-primary btn-small" onclick="savePackageCountry(&quot;'+esc(gameId)+'&quot;)">บันทึก</button></div><div id="package-country-error" class="help" role="status"></div></div></div><div class="field"><label>ราคาขายปกติ (บาท)</label><input name="retail_price" type="number" min="0" step=".01" required value="'+(p.retail_price_satang/100)+'"></div><div class="field"><label>ราคาตัวแทน (บาท)</label><input name="agent_price" type="number" min="0" step=".01" value="'+(p.agent_price_satang/100)+'"></div><div class="field"><label>ราคาทุน (บาท)</label><input name="cost" type="number" min="0" step=".01" value="'+(p.cost_satang/100)+'"></div><div class="panel-card" style="padding:14px;margin:13px 0"><label class="check-line"><input type="checkbox" name="promo_active" '+(p.promo_active?'checked':'')+'> เปิดใช้ราคาโปรโมชัน</label><div class="field"><label>ราคาโปรโมชัน (บาท)</label><input name="promo_price" type="number" min="0" step=".01" value="'+(p.promo_price_satang?p.promo_price_satang/100:'')+'" placeholder="เว้นว่างหากไม่มีโปร"></div><div class="field"><label>เริ่มโปรโมชัน</label><input name="promo_starts_at" type="datetime-local" value="'+packageDateToLocal(p.promo_starts_at)+'"></div><div class="field"><label>สิ้นสุดโปรโมชัน</label><input name="promo_ends_at" type="datetime-local" value="'+packageDateToLocal(p.promo_ends_at)+'"></div><span class="help">ราคาโปรโมชันต้องต่ำกว่าราคาขายปกติ หากไม่กำหนดเวลา ระบบจะเปิดโปรตามสถานะที่เลือก</span></div><div class="field"><label>ช่องทางเติม</label><select name="provider"><option value="manual" '+(p.provider==='manual'?'selected':'')+'>แอดมินเติมเอง</option><option value="24term" '+(p.provider==='24term'?'selected':'')+'>24Term API</option></select></div><div class="field"><label>24Term Product Code</label><input name="product_code" value="'+esc(p.provider_product_code||'')+'"></div><div class="field"><label>24Term Package ID</label><input name="package_id" value="'+esc(p.provider_package_id||'')+'"></div><label class="check-line"><input type="checkbox" name="active" '+(p.active?'checked':'')+'> เปิดขายแพ็กเกจ</label><button class="btn btn-primary" style="width:100%">บันทึกแพ็กเกจ</button></form>');
 renderPackageIconLibrary();
 renderPackageImagePreview(p.image_url||'');
 updatePackageIconSize(p.icon_size_px||46);
 const deleteCountryButton=document.getElementById('package-country-delete');
 if(deleteCountryButton)deleteCountryButton.onclick=()=>{
  const countrySelect=document.getElementById('package-country'),selected=countrySelect?.selectedOptions?.[0];
  if(!countrySelect?.value||!selected){notify('กรุณาเลือกประเทศ/เซิร์ฟเวอร์ที่ต้องการลบ');return}
  const packageCount=packageData.packages.filter(row=>row.country_id===countrySelect.value).length;
  requestDeletePackageCountry(gameId,id||'',countrySelect.value,selected.textContent,packageCount);
 };
 document.getElementById('package-form').onsubmit=async e=>{
  e.preventDefault();const f=new FormData(e.target);
  const promoValue=String(f.get('promo_price')||'').trim();
  const body={name:f.get('name'),detail:f.get('detail'),country_id:f.get('country_id'),retail_price_satang:Math.round(Number(f.get('retail_price'))*100),agent_price_satang:Math.round(Number(f.get('agent_price'))*100),cost_satang:Math.round(Number(f.get('cost'))*100),promo_price_satang:promoValue?Math.round(Number(promoValue)*100):null,promo_active:!!f.get('promo_active'),promo_starts_at:packageDateToUtc(f.get('promo_starts_at')),promo_ends_at:packageDateToUtc(f.get('promo_ends_at')),provider:f.get('provider'),provider_product_code:f.get('product_code'),provider_package_id:f.get('package_id'),image_url:f.get('image_url')||'',icon_size_px:Number(f.get('icon_size_px'))||46,active:!!f.get('active')};
  try{await api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages'+(id?'/'+id:''),{method:id?'PUT':'POST',body:JSON.stringify(body)});closeModal();notify('บันทึกแพ็กเกจแล้ว');managePackages(gameId,'รายการแพ็กเกจ')}catch(e){notify(e.message)}
 };
}
function requestDeletePackageCountry(gameId,packageId,countryId,countryName,packageCount){
 const impact=packageCount>0
  ? 'แพ็กเกจ '+packageCount+' รายการที่ผูกกับประเทศนี้จะไม่ถูกลบ แต่จะถูกนำออกจากหน้าร้านจนกว่าจะกำหนดประเทศใหม่'
  : 'แท็บประเทศนี้จะถูกนำออกจากหน้าร้าน';
 showModal('<h2>ยืนยันลบประเทศ</h2><p class="modal-desc">คุณต้องการลบประเทศ / เซิร์ฟเวอร์ <strong>'+esc(countryName)+'</strong> ใช่หรือไม่</p><div class="notice-box">'+impact+'</div><div style="display:flex;gap:9px;justify-content:flex-end;margin-top:20px"><button type="button" class="btn btn-outline" onclick="closeModal()">ยกเลิก</button><button type="button" id="confirm-delete-package-country" class="btn btn-danger"><i class="fa-solid fa-trash"></i> ยืนยันลบประเทศ</button></div>');
 const confirmButton=document.getElementById('confirm-delete-package-country');
 if(!confirmButton)return;
 confirmButton.onclick=async()=>{
  confirmButton.disabled=true;confirmButton.textContent='กำลังลบ...';
  try{
   const result=await api('/api/admin/games/'+encodeURIComponent(gameId)+'/countries',{method:'DELETE',body:JSON.stringify({country_id:countryId})});
   await packageEditor(gameId,packageId||undefined);
   const count=Number(result.unassigned_packages||0);
   notify('ลบประเทศ '+countryName+' แล้ว'+(count>0?' · แพ็กเกจ '+count+' รายการต้องกำหนดประเทศใหม่':''));
  }catch(error){
   confirmButton.disabled=false;confirmButton.innerHTML='<i class="fa-solid fa-trash"></i> ยืนยันลบประเทศ';
   notify(error.message||'ลบประเทศไม่สำเร็จ');
  }
 };
}

function togglePackageCountryAdd(){
 const box=document.getElementById('package-country-add');if(!box)return;
 box.style.display=box.style.display==='none'?'block':'none';
 if(box.style.display==='block')document.getElementById('package-country-new')?.focus();
}
async function savePackageCountry(gameId){
 const input=document.getElementById('package-country-new'),error=document.getElementById('package-country-error'),name=String(input?.value||'').trim();
 if(!name){if(error)error.textContent='กรุณากรอกชื่อประเทศ';return}
 try{
  const result=await api('/api/admin/games/'+encodeURIComponent(gameId)+'/countries',{method:'POST',body:JSON.stringify({name})});
  const select=document.getElementById('package-country'),country=result.country;
  if(select){const option=document.createElement('option');option.value=country.id;option.textContent=country.name;select.appendChild(option);select.value=country.id}
  if(input)input.value='';
  const box=document.getElementById('package-country-add');if(box)box.style.display='none';
  notify('เพิ่มประเทศ '+country.name+' แล้ว');
 }catch(e){if(error)error.textContent=e.message||'เพิ่มประเทศไม่สำเร็จ'}
}

let game24TermImport=null;
let package24TermImport=null;
function providerProductRows(products,mode){
 return products.map(p=>'<div class="contact-card" style="padding:10px;margin:6px 0"><div style="min-width:0"><strong>'+esc(p.name)+'</strong><div class="help">Product Code: '+esc(p.product_code)+' · ราคาเริ่มต้น '+money(Math.round(Number(p.min_price||0)*100))+'</div></div><button type="button" class="btn btn-soft btn-small" onclick="'+(mode==='game'?'select24TermGame':'select24TermPackageProduct')+'(&quot;'+esc(p.product_code)+'&quot;)">เลือก</button></div>').join('');
}
async function open24TermGamePicker(){
 const box=document.getElementById('game-24term-picker');if(!box)return;box.innerHTML='<div class="help">กำลังดึงรายการเกมจาก 24Term...</div>';
 try{const d=await api('/api/admin/integrations/24term/products');box.innerHTML=d.products.length?'<div class="help">เลือกรายการที่ต้องการนำเข้า</div><div style="max-height:270px;overflow:auto">'+providerProductRows(d.products,'game')+'</div>':'<div class="notice-box">ไม่พบรายการเกมจาก 24Term</div>'}
 catch(e){box.innerHTML='<div class="notice-box">'+esc(e.message)+'</div>'}
}
async function select24TermGame(code){
 const box=document.getElementById('game-24term-picker');if(!box)return;box.innerHTML='<div class="help">กำลังดึงรายละเอียดและแพ็กเกจ...</div>';
 try{
  const d=await api('/api/admin/integrations/24term/products/detail?product_code='+encodeURIComponent(code));
  game24TermImport=d;
  const name=document.querySelector('#game-form [name="name"]'),slug=document.querySelector('#game-form [name="slug"]'),description=document.querySelector('#game-form [name="description"]');
  if(name)name.value=d.product.name||'';
  if(slug){let value=String(d.product.product_code||'').toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'');slug.value=value.length>=2?value:'24term-game'}
  if(description)description.value=d.product.description||'';
  box.innerHTML='<div class="notice-box"><strong>เลือกแล้ว: '+esc(d.product.name)+'</strong><br>พบแพ็กเกจ '+d.packages.length+' รายการ ระบบจะนำเข้าแพ็กเกจทั้งหมดหลังบันทึกเกม</div><div class="field"><label>บวกเพิ่มจากราคาทุน (บาท / แพ็กเกจ)</label><input id="game-24term-margin" type="number" min="0" step=".01" value="0"></div><button type="button" class="btn btn-outline btn-small" onclick="open24TermGamePicker()">เลือกเกมอื่น</button>';
  const summary=document.getElementById('game-24term-summary');if(summary){summary.style.display='block';summary.textContent='เตรียมนำเข้า '+d.packages.length+' แพ็กเกจจาก 24Term'}
 }catch(e){game24TermImport=null;box.innerHTML='<div class="notice-box">'+esc(e.message)+'</div>'}
}
async function open24TermPackagePicker(){
 const box=document.getElementById('package-24term-picker');if(!box)return;box.innerHTML='<div class="help">กำลังดึงรายการเกมจาก 24Term...</div>';
 try{const d=await api('/api/admin/integrations/24term/products');box.innerHTML=d.products.length?'<div class="help">เลือกเกมต้นทาง</div><div style="max-height:230px;overflow:auto">'+providerProductRows(d.products,'package')+'</div>':'<div class="notice-box">ไม่พบรายการเกมจาก 24Term</div>'}
 catch(e){box.innerHTML='<div class="notice-box">'+esc(e.message)+'</div>'}
}
async function select24TermPackageProduct(code){
 const box=document.getElementById('package-24term-picker');if(!box)return;box.innerHTML='<div class="help">กำลังดึงแพ็กเกจจาก 24Term...</div>';
 try{
  const d=await api('/api/admin/integrations/24term/products/detail?product_code='+encodeURIComponent(code));package24TermImport=d;
  box.innerHTML='<div class="notice-box">เกม: '+esc(d.product.name)+' · พบ '+d.packages.length+' แพ็กเกจ</div><div class="field"><label>บวกเพิ่มจากราคาทุน (บาท)</label><input id="package-24term-margin" type="number" min="0" step=".01" value="0"></div><div style="max-height:260px;overflow:auto">'+d.packages.map(p=>'<div class="contact-card" style="padding:10px;margin:6px 0"><div style="min-width:0"><strong>'+esc(p.name)+'</strong><div class="help">Package ID: '+esc(p.package_id)+' · ทุน '+money(Math.round(Number(p.price)*100))+'</div></div><button type="button" class="btn btn-primary btn-small" onclick="apply24TermPackage(&quot;'+esc(p.package_id)+'&quot;)">เลือก</button></div>').join('')+'</div><button type="button" class="btn btn-outline btn-small" style="margin-top:8px" onclick="open24TermPackagePicker()">เลือกเกมอื่น</button>';
 }catch(e){package24TermImport=null;box.innerHTML='<div class="notice-box">'+esc(e.message)+'</div>'}
}
function apply24TermPackage(packageId){
 const d=package24TermImport,box=document.getElementById('package-24term-picker');if(!d||!box)return;
 const p=d.packages.find(x=>String(x.package_id)===String(packageId));if(!p)return;
 const margin=Math.max(0,Number(document.getElementById('package-24term-margin')?.value||0)),cost=Math.round(Number(p.price)*100),retail=cost+Math.round(margin*100);
 const set=(name,value)=>{const el=document.querySelector('#package-form [name="'+name+'"]');if(el)el.value=value};
 set('name',p.name);set('detail','นำเข้าจาก 24Term');set('retail_price',(retail/100).toFixed(2));set('cost',(cost/100).toFixed(2));set('provider','24term');set('product_code',d.product.product_code);set('package_id',p.package_id);
 box.innerHTML='<div class="notice-box">ดึงข้อมูลแล้ว: '+esc(p.name)+' · ทุน '+money(cost)+' · ราคาขาย '+money(retail)+'<br>ตรวจสอบและแก้ไขราคาได้ก่อนบันทึก</div>';
}

function clearPageEditor(slug){const el=document.getElementById('page-'+slug);if(el)el.value=''}
async function loadAdminPages(){const box=document.getElementById('admin-pages-editor');if(!box)return;const d=await api('/api/admin/pages');box.innerHTML=['terms','privacy'].map(k=>{const p=d.pages[k];return '<div class="panel-card" style="margin-bottom:14px"><h3>'+esc(p.title)+'</h3><div class="field"><label>HTML</label><textarea id="page-'+k+'" rows="10">'+esc(p.html_content)+'</textarea></div><button class="btn btn-primary btn-small" data-admin-permission="pages.edit" onclick="savePage(this.dataset.slug)" data-slug="'+k+'">บันทึกเนื้อหา</button><button class="btn btn-outline btn-small" data-admin-permission="pages.edit" onclick="clearPageEditor(&quot;'+k+'&quot;)">ลบเนื้อหาทั้งหมด</button></div>'}).join('')}
async function savePage(slug){try{await api('/api/admin/pages/'+slug,{method:'PUT',body:JSON.stringify({html_content:document.getElementById('page-'+slug).value})});notify('บันทึกเนื้อหาแล้ว')}catch(e){notify(e.message)}}
const bankCommonsLogo=file=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(file);
const bankSiteFavicon=domain=>'https://www.google.com/s2/favicons?domain='+encodeURIComponent(domain)+'&sz=128';
const THAI_BANKS=[
 {code:'BBL',name:'ธนาคารกรุงเทพ',english:'Bangkok Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Bangkok Bank 2023 (Thai version).svg'),aliases:['กรุงเทพ','Bangkok Bank']},
 {code:'KTB',name:'ธนาคารกรุงไทย',english:'Krungthai Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankSiteFavicon('www.ktb.co.th'),aliases:['กรุงไทย','Krung Thai','Krungthai']},
 {code:'BAY',name:'ธนาคารกรุงศรีอยุธยา',english:'Bank of Ayudhya',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Krungsri Logo.svg'),aliases:['กรุงศรี','กรุงศรีอยุธยา','Krungsri','Bank of Ayudhya']},
 {code:'KBANK',name:'ธนาคารกสิกรไทย',english:'Kasikornbank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Kasikornbank Logo.svg'),aliases:['กสิกรไทย','กสิกร','KBank','Kasikornbank']},
 {code:'KKP',name:'ธนาคารเกียรตินาคินภัทร',english:'Kiatnakin Phatra Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Kiatnakin Phatra Bank Logo.svg'),aliases:['เกียรตินาคิน','เกียรตินาคินภัทร','KKP','Kiatnakin']},
 {code:'CIMBT',name:'ธนาคารซีไอเอ็มบี ไทย',english:'CIMB Thai Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('CIMB Thai Bank Logo.svg'),aliases:['ซีไอเอ็มบี','CIMB Thai','CIMBT']},
 {code:'TISCO',name:'ธนาคารทิสโก้',english:'TISCO Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankSiteFavicon('www.tisco.co.th'),aliases:['ทิสโก้','TISCO']},
 {code:'TTB',name:'ธนาคารทหารไทยธนชาต',english:'ttb',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('TTB Logo.svg'),aliases:['ทีทีบี','ทหารไทยธนชาต','ttb','TMBThanachart']},
 {code:'SCB',name:'ธนาคารไทยพาณิชย์',english:'Siam Commercial Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Siam Commercial Bank Logo.svg'),aliases:['ไทยพาณิชย์','SCB','Siam Commercial']},
 {code:'BAAC',name:'ธนาคารเพื่อการเกษตรและสหกรณ์การเกษตร',english:'BAAC',group:'สถาบันการเงินเฉพาะกิจ',logo:bankCommonsLogo('BAAC Logo.svg'),aliases:['ธ.ก.ส.','ธกส','BAAC']},
 {code:'UOB',name:'ธนาคารยูโอบี',english:'United Overseas Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankSiteFavicon('www.uob.co.th'),aliases:['ยูโอบี','UOB']},
 {code:'GSB',name:'ธนาคารออมสิน',english:'Government Savings Bank',group:'สถาบันการเงินเฉพาะกิจ',logo:bankSiteFavicon('www.gsb.or.th'),aliases:['ออมสิน','GSB']},
 {code:'GHB',name:'ธนาคารอาคารสงเคราะห์',english:'Government Housing Bank',group:'สถาบันการเงินเฉพาะกิจ',logo:bankCommonsLogo('Logo of GH Bank.svg'),aliases:['ธอส.','อาคารสงเคราะห์','GHB']},
 {code:'IBANK',name:'ธนาคารอิสลามแห่งประเทศไทย',english:'Islamic Bank of Thailand',group:'สถาบันการเงินเฉพาะกิจ',logo:bankCommonsLogo('Islamic Bank of Thailand Logo.svg'),aliases:['ไอแบงก์','อิสลาม','iBank']},
 {code:'SME',name:'ธนาคารพัฒนาวิสาหกิจขนาดกลางและขนาดย่อมแห่งประเทศไทย',english:'SME Development Bank',group:'สถาบันการเงินเฉพาะกิจ',logo:bankCommonsLogo('SME Development Bank Logo.svg'),aliases:['SME Bank','SME Development Bank']},
 {code:'EXIM',name:'ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย',english:'EXIM Bank Thailand',group:'สถาบันการเงินเฉพาะกิจ',logo:bankCommonsLogo('EXIM Bank Logo.svg'),aliases:['EXIM','เอ็กซิม']},
 {code:'LH',name:'ธนาคารแลนด์ แอนด์ เฮ้าส์',english:'Land and Houses Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Logo-Lh Bank.svg'),aliases:['แอลเอช','LH Bank','Land and Houses']},
 {code:'THAICREDIT',name:'ธนาคารไทยเครดิต',english:'Thai Credit Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Thai Credit Bank Logo.svg'),aliases:['ไทยเครดิต','Thai Credit']},
 {code:'BOCT',name:'ธนาคารแห่งประเทศจีน (ไทย)',english:'Bank of China (Thai)',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Bank of China symbol.svg'),aliases:['Bank of China','ธนาคารจีน']},
 {code:'MEGA',name:'ธนาคารเมกะ สากลพาณิชย์',english:'Mega International Commercial Bank',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankSiteFavicon('www.megabank.com.tw'),aliases:['Mega International','MEGA']},
 {code:'ICBCT',name:'ธนาคารไอซีบีซี (ไทย)',english:'ICBC Thai',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('ICBC China logo.svg'),aliases:['ICBC','ไอซีบีซี']},
 {code:'SCBT',name:'ธนาคารสแตนดาร์ดชาร์เตอร์ด (ไทย)',english:'Standard Chartered Bank (Thai)',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankCommonsLogo('Standard Chartered (2021).svg'),aliases:['Standard Chartered','สแตนดาร์ดชาร์เตอร์ด']},
 {code:'SMTB',name:'ธนาคารซูมิโตโม มิตซุย ทรัสต์ (ไทย)',english:'Sumitomo Mitsui Trust Bank (Thai)',group:'ธนาคารพาณิชย์ในประเทศ',logo:bankSiteFavicon('www.smtb.jp'),aliases:['Sumitomo Mitsui Trust','SMTB']},
 {code:'IOB',name:'ธนาคารอินเดียน โอเวอร์ซีส์',english:'Indian Overseas Bank',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.iob.in'),aliases:['Indian Overseas Bank','IOB']},
 {code:'BNP',name:'ธนาคารบีเอ็นพี พารีบาส์',english:'BNP Paribas',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('group.bnpparibas'),aliases:['BNP Paribas','BNP']},
 {code:'BOFA',name:'ธนาคารแห่งอเมริกา',english:'Bank of America',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.bankofamerica.com'),aliases:['Bank of America','BofA']},
 {code:'JPMC',name:'ธนาคารเจพีมอร์แกน เชส',english:'JPMorgan Chase Bank',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.jpmorganchase.com'),aliases:['JPMorgan','JP Morgan']},
 {code:'CITI',name:'ธนาคารซิตี้แบงก์',english:'Citibank',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.citibank.co.th'),aliases:['Citibank','Citi','ซิตี้แบงก์']},
 {code:'RHB',name:'ธนาคารอาร์เอชบี',english:'RHB Bank Berhad',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.rhbgroup.com'),aliases:['RHB']},
 {code:'DB',name:'ธนาคารดอยซ์แบงก์',english:'Deutsche Bank',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.db.com'),aliases:['Deutsche Bank']},
 {code:'HSBC',name:'ธนาคารเอชเอสบีซี',english:'HSBC',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.hsbc.co.th'),aliases:['HSBC','เอชเอสบีซี']},
 {code:'MIZUHO',name:'ธนาคารมิซูโฮ',english:'Mizuho Bank',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.mizuhogroup.com'),aliases:['Mizuho']},
 {code:'OCBC',name:'ธนาคารโอเวอร์ซี-ไชนีสแบงกิ้งคอร์ปอเรชั่น',english:'OCBC',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.ocbc.com'),aliases:['OCBC']},
 {code:'SMBC',name:'ธนาคารซูมิโตโม มิตซุย',english:'Sumitomo Mitsui Banking Corporation',group:'ธนาคารต่างประเทศ',logo:bankSiteFavicon('www.smbc.co.jp'),aliases:['SMBC','Sumitomo Mitsui Banking']}
];
function bankByCode(code){return THAI_BANKS.find(bank=>bank.code===String(code||'').toUpperCase())||null}
function findBankByName(name){
 const value=String(name||'').trim().toLocaleLowerCase();
 if(!value)return null;
 return THAI_BANKS.find(bank=>bank.name.toLocaleLowerCase()===value||bank.english.toLocaleLowerCase()===value||bank.aliases.some(alias=>value===alias.toLocaleLowerCase()||value.includes(alias.toLocaleLowerCase())||alias.toLocaleLowerCase().includes(value)))||null;
}
function bankLogo(bank,className){
 return bank?'<img class="'+(className||'bank-brand-logo')+'" src="'+esc(bank.logo)+'" alt="'+esc(bank.name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'';
}
function bankChoiceMarkup(bank){
 return bank?'<span style="display:flex;align-items:center;gap:12px">'+bankLogo(bank,'bank-brand-logo')+'<span><strong>'+esc(bank.name)+'</strong><br><small style="color:var(--muted)">'+esc(bank.english)+'</small></span></span>':'<span class="bank-placeholder">แตะเพื่อเลือกธนาคาร</span>';
}
function renderBankOptions(filter){
 const q=String(filter||'').trim().toLocaleLowerCase();
 const groups=[...new Set(THAI_BANKS.map(bank=>bank.group))];
 let html='';
 for(const group of groups){
  const items=THAI_BANKS.filter(bank=>bank.group===group&&(!q||[bank.name,bank.english,bank.code,...bank.aliases].join(' ').toLocaleLowerCase().includes(q)));
  if(!items.length)continue;
  html+='<div class="bank-group-label">'+esc(group)+'</div>'+items.map(bank=>'<button type="button" class="bank-option" data-bank-code="'+esc(bank.code)+'" onclick="chooseStoreBank(this.dataset.bankCode)">'+bankLogo(bank,'bank-brand-logo')+'<span class="bank-option-name"><strong>'+esc(bank.name)+'</strong><small>'+esc(bank.english)+'</small></span></button>').join('');
 }
 return html||'<div class="empty">ไม่พบธนาคารที่ค้นหา</div>';
}
function openBankSelector(){
 showModal('<h2>เลือกธนาคาร</h2><p class="modal-desc">ค้นหาจากชื่อธนาคารภาษาไทย ภาษาอังกฤษ หรือรหัสธนาคาร</p><div class="field bank-search"><input id="bank-search" type="search" placeholder="พิมพ์ชื่อธนาคารที่ต้องการ"></div><div id="bank-select-list" class="bank-select-list">'+renderBankOptions('')+'</div>');
 const input=document.getElementById('bank-search');
 input?.addEventListener('input',()=>{const list=document.getElementById('bank-select-list');if(list)list.innerHTML=renderBankOptions(input.value)});
}
function chooseStoreBank(code){
 const bank=bankByCode(code);if(!bank)return;
 const codeInput=document.getElementById('bank_code'),nameInput=document.getElementById('bank_name'),current=document.getElementById('bank-selected');
 if(codeInput)codeInput.value=bank.code;
 if(nameInput)nameInput.value=bank.name;
 if(current)current.innerHTML=bankChoiceMarkup(bank)+'<i class="fa-solid fa-chevron-down" style="margin-left:auto;color:var(--muted)"></i>';
 closeModal();
}
async function loadAdminSettings(){
 const box=document.getElementById('admin-settings-form');if(!box)return;
 const d=await api('/api/admin/settings'),v=d.settings||{};
 const selectedBank=bankByCode(v.bank_code)||findBankByName(v.bank_name);
 const qrPreview=(url,id)=>url?'<img id="'+id+'" class="payment-qr-preview" src="'+esc(url)+'" alt="QR Code">':'<div id="'+id+'" class="help">ยังไม่ได้อัปโหลด QR Code</div>';
 box.innerHTML='<form id="settings-form">'+
  '<div class="panel-card" style="padding:15px;margin-bottom:14px"><h3 style="margin:0 0 5px">พร้อมเพย์ (PromptPay)</h3><div class="field"><label>PromptPay ID (เบอร์โทรศัพท์ / เลขพร้อมเพย์)</label><input name="promptpay_id" value="'+esc(v.promptpay_id||'')+'" placeholder="0812345678"></div>'+
  '<div class="payment-upload-row"><label>QR Code พร้อมเพย์สำหรับรับเงิน</label><input id="promptpay-qr-file" type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadPaymentQr(this,&quot;promptpay_qr_url&quot;,&quot;promptpay-qr-preview&quot;)"><input type="hidden" id="promptpay_qr_url" name="promptpay_qr_url" value="'+esc(v.promptpay_qr_url||'')+'"><div id="promptpay-qr-preview-wrap">'+qrPreview(v.promptpay_qr_url,'promptpay-qr-preview')+'</div><button type="button" class="btn btn-outline btn-small" onclick="clearPaymentQr(&quot;promptpay_qr_url&quot;,&quot;promptpay-qr-preview-wrap&quot;)">นำ QR ออกจากหน้าชำระเงิน</button><p class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB</p></div></div>'+
  '<div class="panel-card" style="padding:15px;margin-bottom:14px"><h3 style="margin:0 0 5px">บัญชีธนาคาร</h3><div class="field"><label>ชื่อธนาคาร</label><input type="hidden" name="bank_code" id="bank_code" value="'+esc(selectedBank?.code||v.bank_code||'')+'"><input type="hidden" name="bank_name" id="bank_name" value="'+esc(selectedBank?.name||v.bank_name||'')+'"><button type="button" id="bank-selected" class="bank-select-current" onclick="openBankSelector()">'+bankChoiceMarkup(selectedBank)+'<i class="fa-solid fa-chevron-down" style="margin-left:auto;color:var(--muted)"></i></button><p class="help">เลือกธนาคารจากรายชื่อ พร้อมโลโก้ประจำธนาคาร</p></div><div class="field"><label>เลขบัญชี</label><input name="bank_account_number" inputmode="numeric" value="'+esc(v.bank_account_number||'')+'" placeholder="กรอกเลขบัญชีธนาคาร"></div><div class="field"><label>ชื่อบัญชี</label><input name="bank_account_name" value="'+esc(v.bank_account_name||'')+'" placeholder="ชื่อเจ้าของบัญชี"></div></div>'+
  '<div class="panel-card" style="padding:15px;margin-bottom:14px"><h3 style="margin:0 0 5px"><img class="payment-wallet-settings-logo" src="https://www.truemoney.com/wp-content/uploads/2021/01/truemoney-wallet-logo-300x300-1.jpg" alt="TrueMoney Wallet" loading="lazy">TrueMoney Wallet</h3><div class="field"><label>เบอร์ TrueMoney Wallet</label><input name="truemoney_phone" inputmode="numeric" value="'+esc(v.truemoney_phone||'')+'" placeholder="08XXXXXXXX"></div><div class="field"><label>ชื่อบัญชี TrueMoney Wallet</label><input name="truemoney_account_name" value="'+esc(v.truemoney_account_name||'')+'" placeholder="ชื่อเจ้าของ Wallet"></div>'+
  '<div class="payment-upload-row"><label>QR Code TrueMoney Wallet</label><input id="truemoney-qr-file" type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadPaymentQr(this,&quot;truemoney_qr_url&quot;,&quot;truemoney-qr-preview&quot;)"><input type="hidden" id="truemoney_qr_url" name="truemoney_qr_url" value="'+esc(v.truemoney_qr_url||'')+'"><div id="truemoney-qr-preview-wrap">'+qrPreview(v.truemoney_qr_url,'truemoney-qr-preview')+'</div><button type="button" class="btn btn-outline btn-small" onclick="clearPaymentQr(&quot;truemoney_qr_url&quot;,&quot;truemoney-qr-preview-wrap&quot;)">นำ QR ออกจากหน้าชำระเงิน</button><p class="help">รองรับ JPG, PNG และ WEBP ไม่เกิน 5 MB</p></div></div>'+
  '<div class="panel-card" style="padding:15px;margin-bottom:14px"><h3 style="margin:0 0 5px">ข้อมูลร้านค้า</h3><div class="field"><label>ลิงก์ติดต่อแอดมิน</label><input name="contact_url" value="'+esc(v.contact_url||'')+'" placeholder="https://line.me/..."></div></div>'+
  '<button class="btn btn-primary" style="width:100%">บันทึกช่องทางการชำระเงิน</button></form>';
 document.getElementById('settings-form').onsubmit=async e=>{
  e.preventDefault();const f=new FormData(e.target);
  try{
   await api('/api/admin/settings',{method:'PUT',body:JSON.stringify({
    promptpay_id:f.get('promptpay_id'),
    promptpay_qr_url:f.get('promptpay_qr_url'),
    bank_code:f.get('bank_code'),
    bank_name:f.get('bank_name'),
    bank_account_number:f.get('bank_account_number'),
    bank_account_name:f.get('bank_account_name'),
    truemoney_phone:f.get('truemoney_phone'),
    truemoney_account_name:f.get('truemoney_account_name'),
    truemoney_qr_url:f.get('truemoney_qr_url'),
    contact_url:f.get('contact_url')
   })});
   notify('บันทึกช่องทางการชำระเงินแล้ว');
   await loadAdminSettings();
  }catch(error){notify(error.message)}
 };
}

function websiteHuePalette(saturation,lightness){
 const toHex=n=>Math.round(n).toString(16).padStart(2,"0");
 return Array.from({length:36},(_,index)=>{
  const h=index*10/60,ss=saturation/100,ll=lightness/100;
  const c=(1-Math.abs(2*ll-1))*ss,x=c*(1-Math.abs(h%2-1)),m=ll-c/2;
  let r=0,g=0,b=0;
  if(h<1){r=c;g=x}else if(h<2){r=x;g=c}else if(h<3){g=c;b=x}else if(h<4){g=x;b=c}else if(h<5){r=x;b=c}else{r=c;b=x}
  return "#"+toHex((r+m)*255)+toHex((g+m)*255)+toHex((b+m)*255);
 });
}
const WEBSITE_COLOR_PALETTES={
 normal:websiteHuePalette(88,48).concat(["#000000","#333333","#666666","#999999","#ffffff"]),
 pastel:websiteHuePalette(56,84).concat(["#f6e9ee","#eadff0","#e6ebf2","#ffffff"]),
 neutral:["#000000","#2b2b2b","#4b4650","#675b69","#897f91","#a7a0a9","#c9c4ca","#e7e3e8","#ffffff"]
};
function websitePaletteHtml(key,mode){
 const editable=canAdmin("website.settings.edit");
 const normal=mode==="normal"?WEBSITE_COLOR_PALETTES.normal:WEBSITE_COLOR_PALETTES.normal;
 const pastel=mode==="neutral"?WEBSITE_COLOR_PALETTES.neutral:WEBSITE_COLOR_PALETTES.pastel;
 const row=(colors)=>colors.map(c=>'<button type="button" class="website-color-swatch" '+(editable?'':'disabled')+' title="'+c+'" aria-label="เลือกสี '+c+'" style="background:'+c+'" onclick="setWebsiteColor(&quot;'+key+'&quot;,&quot;'+c+'&quot;)"></button>').join('');
 return '<details class="website-palette-group"><summary>เลือกสีโทนปกติ / โทนพาสเทล</summary><div class="help" style="margin:8px 0 4px">โทนปกติ</div><div class="website-palette">'+row(normal)+'</div><div class="help" style="margin:8px 0 4px">โทนพาสเทล</div><div class="website-palette">'+row(pastel)+'</div></details>';
}
function setWebsiteColor(key,value){
 const hidden=document.getElementById('website-'+key),picker=document.getElementById('website-picker-'+key),text=document.getElementById('website-text-'+key);
 const color=String(value||'').toLowerCase();
 if(!/^#[0-9a-f]{6}$/i.test(color))return;
 if(hidden)hidden.value=color;if(picker)picker.value=color;if(text)text.value=color;
 updateWebsiteColorPreview();
 updateWebsiteHeroPreview();
 updateWebsiteThemePreview();
}
function updateWebsiteColorPreview(){
 const read=key=>document.getElementById('website-'+key)?.value||'';
 const primary=document.getElementById('website-primary-preview'),secondary=document.getElementById('website-secondary-preview');
 if(primary){primary.style.background=read('primary_button_bg');primary.style.color=read('primary_button_text');}
 if(secondary){secondary.style.background=read('secondary_button_bg');secondary.style.color=read('secondary_button_text');secondary.style.borderColor=read('secondary_button_bg');}
}
function setWebsiteImage(input,field){
 const url=input?.dataset?.url||'';
 const hidden=document.getElementById('website-'+field),preview=document.getElementById('website-'+field+'-preview');
 if(hidden)hidden.value=url;
 if(preview)preview.innerHTML=url?'<img src="'+esc(url)+'" alt="ตัวอย่างรูปภาพ">':'<span class="help">ยังไม่ได้เลือกรูปภาพ</span>';
 const status=document.getElementById('website-'+field+'-status');if(status)status.textContent=url?'อัปโหลดแล้ว — กดบันทึกการตั้งค่าเพื่อใช้งาน':'';
}
async function uploadWebsiteImage(input,field){
 const file=input?.files?.[0];if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){input.value='';notify('รองรับ JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB');return}
 try{
  input.disabled=true;const result=await uploadImageFile(file);
  const hidden=document.getElementById('website-'+field);if(hidden)hidden.value=result.url;
  const preview=document.getElementById('website-'+field+'-preview');
  if(preview)preview.innerHTML='<img src="'+esc(result.url)+'" alt="ตัวอย่างรูปภาพ">';
  const status=document.getElementById('website-'+field+'-status');if(status)status.textContent='อัปโหลดแล้ว — กดบันทึกการตั้งค่าเพื่อใช้งาน';
  if(field==='hero_image_url')updateWebsiteHeroPreview();
  if(field==='theme_bg_image_url')initWebsiteThemeImageSampler(result.url||'');
  notify('อัปโหลดรูปภาพแล้ว กรุณากดบันทึกการตั้งค่า');
 }catch(error){notify(error.message||'อัปโหลดรูปภาพไม่สำเร็จ')}
 finally{input.disabled=false;input.value=''}
}
function clearWebsiteImage(field){
 const hidden=document.getElementById('website-'+field),preview=document.getElementById('website-'+field+'-preview'),status=document.getElementById('website-'+field+'-status');
 if(hidden)hidden.value='';if(preview)preview.innerHTML='<span class="help">ยังไม่ได้เลือกรูปภาพ</span>';if(status)status.textContent='ลบรูปที่เลือกแล้ว — กดบันทึกการตั้งค่าเพื่อยืนยัน';
 if(field==='hero_image_url')updateWebsiteHeroPreview();
 if(field==='theme_bg_image_url')initWebsiteThemeImageSampler('');
}
function websiteHeroValue(key){return document.getElementById('website-'+key)?.value??''}
function setWebsiteHeroPreset(mode){
 const color=document.getElementById('website-hero_bg_overlay_color'),opacity=document.getElementById('website-hero_bg_overlay_opacity');
 if(mode==='light'){if(color)color.value='#ffffff';if(opacity)opacity.value='20';const title=document.getElementById('website-hero_title_color'),copy=document.getElementById('website-hero_copy_color');if(title)title.value='#2d2334';if(copy)copy.value='#65596d'}
 else if(mode==='dark'){if(color)color.value='#17121d';if(opacity)opacity.value='48';const title=document.getElementById('website-hero_title_color'),copy=document.getElementById('website-hero_copy_color');if(title)title.value='#ffffff';if(copy)copy.value='#f5edf5'}
 updateWebsiteHeroPreview();
}
function updateWebsiteHeroPreview(){
 const preview=document.getElementById('website-hero-live-preview');
 if(!preview)return;
 const read=key=>websiteHeroValue(key),image=read('hero_image_url');
 preview.classList.toggle('has-custom-background',!!image);
 if(image)preview.style.setProperty('--hero-bg-image','url('+JSON.stringify(image)+')');
 else preview.style.removeProperty('--hero-bg-image');
 const positions={center:'center center',top:'center top',bottom:'center bottom',left:'left center',right:'right center'};
 preview.style.setProperty('--hero-bg-position',positions[read('hero_bg_position')]||'center center');
 preview.style.setProperty('--hero-bg-zoom',String(Math.max(.8,Math.min(1.8,Number(read('hero_bg_zoom')||100)/100))));
 preview.style.setProperty('--hero-overlay-color',read('hero_bg_overlay_color')||'#ffffff');
 preview.style.setProperty('--hero-overlay-opacity',String(Math.max(0,Math.min(.95,Number(read('hero_bg_overlay_opacity')||0)/100))));
 preview.style.setProperty('--hero-title-color',read('hero_title_color')||'#2d2334');
 preview.style.setProperty('--hero-copy-color',read('hero_copy_color')||'#65596d');
 preview.style.setProperty('--hero-title-size',(Math.max(28,Math.min(56,Number(read('hero_title_size'))||50)))+'px');
 preview.style.setProperty('--hero-copy-size',(Math.max(13,Math.min(22,Number(read('hero_copy_size'))||15)))+'px');
 preview.style.setProperty('--hero-button-scale',String(Math.max(.8,Math.min(1.3,Number(read('hero_button_scale')||100)/100))));
 preview.style.setProperty('--hero-title-weight',String(read('hero_title_weight')||700));
 preview.style.setProperty('--hero-copy-weight',String(read('hero_copy_weight')||500));
 preview.style.setProperty('--hero-button-weight',String(read('hero_button_weight')||600));
 const primaryStyle=heroHexToRgba(read('primary_button_bg')||'#b97794',Number(read('primary_button_opacity')||100)/100);
 const secondaryStyle=heroHexToRgba(read('secondary_button_bg')||'#ffffff',Number(read('secondary_button_opacity')||100)/100);
 [document.getElementById('website-primary-preview'),document.getElementById('website-primary-preview-copy')].filter(Boolean).forEach(el=>{el.style.background=primaryStyle;el.style.color=read('primary_button_text')||'#ffffff'});
 [document.getElementById('website-secondary-preview'),document.getElementById('website-secondary-preview-copy')].filter(Boolean).forEach(el=>{el.style.background=secondaryStyle;el.style.color=read('secondary_button_text')||'#675b69';el.style.borderColor=secondaryStyle});
 document.querySelectorAll('[data-hero-range]').forEach(input=>{
  const output=document.getElementById(input.id+'-value');
  if(output)output.textContent=input.value+(input.dataset.suffix||'');
 });
}
function updateWebsiteHeroControl(){updateWebsiteHeroPreview()}
function websiteHeroColorControl(key,title,value,editable){
 return '<div class="field"><label>'+title+'</label><div class="website-color-row"><input type="color" id="website-'+key+'" value="'+esc(value)+'" '+(editable?'':'disabled')+' oninput="updateWebsiteHeroPreview()"></div></div>';
}
function websiteHeroRange(key,title,value,min,max,step,suffix,editable){
 return '<div class="field"><label for="website-'+key+'">'+title+' <strong id="website-'+key+'-value">'+value+(suffix||'')+'</strong></label><input data-hero-range data-suffix="'+(suffix||'')+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" id="website-'+key+'" value="'+value+'" oninput="updateWebsiteHeroControl()" '+(editable?'':'disabled')+' style="width:100%"></div>';
}
function websiteHeroWeightControl(key,title,value,editable){
 const choices=[300,400,500,600,700,800,900],labels={300:'บางมาก',400:'บาง',500:'ปกติ',600:'กึ่งหนา',700:'หนา',800:'หนามาก',900:'หนาพิเศษ'};
 return '<div class="field"><label for="website-'+key+'">'+title+'</label><select id="website-'+key+'" onchange="updateWebsiteHeroPreview()" '+(editable?'':'disabled')+'>'+choices.map(weight=>'<option value="'+weight+'" '+(Number(value)===weight?'selected':'')+'>'+labels[weight]+' ('+weight+')</option>').join('')+'</select></div>';
}

const WEBSITE_THEME_PRESETS=[
{id:'default',name:'มินิมอล',desc:'ขาวสะอาด เรียบหรู',bg:'#ffffff',surface:'#ffffff',ink:'#30283a',accent:'#b97794',border:'#f0e7f1',effect:'none'},
{id:'cream',name:'ครีมละมุน',desc:'ครีม เบจ อบอุ่น',bg:'#f7f2e9',surface:'#fffdf8',ink:'#514638',accent:'#b28b64',border:'#e9dece',effect:'none'},
{id:'sakura',name:'ซากุระ',desc:'ชมพูพาสเทล',bg:'#fff1f6',surface:'#fffafd',ink:'#573d4c',accent:'#d982aa',border:'#f4d7e4',effect:'petals'},
{id:'lavender',name:'ลาเวนเดอร์',desc:'ม่วงอ่อนนุ่ม',bg:'#f3efff',surface:'#fcfaff',ink:'#443b5e',accent:'#9275d5',border:'#e2d8fa',effect:'sparkles'},
{id:'ocean',name:'มหาสมุทร',desc:'ฟ้าใสสะอาด',bg:'#edf7ff',surface:'#fbfdff',ink:'#24455c',accent:'#388db8',border:'#cfe8f6',effect:'bubbles'},
{id:'mint',name:'มิ้นต์',desc:'เขียวอ่อนสบายตา',bg:'#eef8f1',surface:'#fbfffc',ink:'#315344',accent:'#4d9b77',border:'#d5eadc',effect:'none'},
{id:'peach',name:'พีช',desc:'ส้มพีชอบอุ่น',bg:'#fff2eb',surface:'#fffaf7',ink:'#624337',accent:'#dc936f',border:'#f2ddcf',effect:'none'},
{id:'sunset',name:'ซันเซ็ต',desc:'ชมพูส้มไล่เฉด',bg:'#fff0ed',surface:'#fffaf9',ink:'#633d4b',accent:'#d87583',border:'#f4d8d7',effect:'sparkles'},
{id:'midnight',name:'มิดไนท์',desc:'กลางคืนหรูหรา',bg:'#171522',surface:'#242234',ink:'#f5f0ff',accent:'#b39be8',border:'#3b3651',effect:'stars'},
{id:'christmas',name:'คริสต์มาส',desc:'แดง เขียว หิมะตก',bg:'#eef6ef',surface:'#fbfffb',ink:'#234634',accent:'#b82e45',border:'#d5e8d9',effect:'snow'},
{id:'halloween',name:'ฮาโลวีน',desc:'ส้ม ม่วง ค้างคาว',bg:'#211a2b',surface:'#30243a',ink:'#fff1df',accent:'#f18b36',border:'#4b3456',effect:'bats'},
{id:'newyear',name:'ปีใหม่',desc:'ทอง แชมเปญ ประกายดาว',bg:'#f8f3e7',surface:'#fffdf7',ink:'#4b3e27',accent:'#b68a35',border:'#eadfbe',effect:'confetti'},
{id:'valentine',name:'วาเลนไทน์',desc:'ชมพูแดง หัวใจ',bg:'#fff0f4',surface:'#fffafd',ink:'#5b3042',accent:'#db648c',border:'#f3d4e0',effect:'hearts'},
{id:'summer',name:'ซัมเมอร์',desc:'เหลืองสดใส',bg:'#fff9e8',surface:'#fffef8',ink:'#584b28',accent:'#d2a52b',border:'#f0e5bd',effect:'sunshine'},
{id:'autumn',name:'ฤดูใบไม้ร่วง',desc:'น้ำตาล ส้ม เอิร์ธโทน',bg:'#f5eee6',surface:'#fffbf6',ink:'#554033',accent:'#b87943',border:'#e8d8c8',effect:'leaves'},
{id:'galaxy',name:'กาแล็กซี',desc:'ม่วง น้ำเงิน อวกาศ',bg:'#17182e',surface:'#252744',ink:'#f1efff',accent:'#9a8cf0',border:'#41436a',effect:'stars'}
];
function siteThemeEditor(v,editable){
 const selected=String(v.site_theme||'default'),theme=WEBSITE_THEME_PRESETS.find(x=>x.id===selected)||WEBSITE_THEME_PRESETS[0],bg=v.theme_bg_color||theme.bg;
 const options=WEBSITE_THEME_PRESETS.map(t=>'<option value="'+t.id+'" '+(t.id===selected?'selected':'')+'>'+t.name+' — '+t.desc+'</option>').join('');
 const cards=WEBSITE_THEME_PRESETS.map(t=>'<button type="button" class="site-theme-choice '+(t.id===selected?'active':'')+'" onclick="selectWebsiteTheme(\''+t.id+'\')" '+(editable?'':'disabled')+'><span style="background:'+t.bg+';border-color:'+t.border+'"><i style="background:'+t.accent+'"></i></span><strong>'+t.name+'</strong><small>'+t.desc+'</small></button>').join('');
 const colors=['#ffffff','#faf9f6','#f5f1eb','#eee9e2','#e8e2da','#ded8d0','#d2d0cc','#c5c3bf','#fdf2f4','#f8e6ed','#f2d7e3','#ead0e8','#f2edff','#e8e1fa','#d9d0f2','#c5b9e8','#eff8f4','#dcefe6','#c7e4d6','#b4d8c8','#eff7ff','#dceefa','#c8e3f4','#afd3e8','#fff8e9','#f5e8c8','#ecd9a7','#dfc78e'];
 return '<div class="panel-card site-theme-editor" style="padding:15px;margin:14px 0"><h3 style="margin:0 0 5px">ธีมและพื้นหลังทั้งเว็บไซต์</h3><p class="help">เลือกธีมสำเร็จรูป หรือกำหนดสีพื้นหลังเองได้ทุกเฉด ใช้ได้กับหน้าหลัก หน้าร้าน หน้าเกม หน้าสมาชิก และหน้าระบบต่าง ๆ</p><div class="field"><label for="website-site_theme">เลือกธีมเว็บไซต์</label><select id="website-site_theme" '+(editable?'':'disabled')+' onchange="selectWebsiteTheme(this.value)">'+options+'</select></div><div class="site-theme-grid">'+cards+'</div><div class="field"><label>สีพื้นหลังเว็บไซต์</label><div class="website-color-row"><input type="color" id="website-picker-theme_bg_color" value="'+bg+'" '+(editable?'':'disabled')+' oninput="setWebsiteColor(\'theme_bg_color\',this.value)"><input class="field" id="website-text-theme_bg_color" value="'+bg+'" maxlength="7" '+(editable?'':'disabled')+' oninput="setWebsiteColor(\'theme_bg_color\',this.value)" style="margin:0"></div><input type="hidden" id="website-theme_bg_color" value="'+bg+'"></div><div class="site-color-presets"><strong>ชุดสีมินิมอล · พาสเทล · เอิร์ธโทน</strong><div>'+colors.map(c=>'<button type="button" title="'+c+'" style="background:'+c+'" onclick="setWebsiteColor(\'theme_bg_color\',\''+c+'\')" '+(editable?'':'disabled')+'></button>').join('')+'</div><small>ใช้ตัวเลือกสีเพื่อเลือกได้ทุกสีและทุกเฉด หรือเลือกจากชุดสีด้านบน</small></div><div class="field"><label>ภาพพื้นหลังเว็บไซต์ (ไม่บังคับ)</label><div id="website-theme_bg_image_url-preview" class="website-image-preview">'+(v.theme_bg_image_url?'<img src="'+esc(v.theme_bg_image_url)+'" alt="ภาพพื้นหลังเว็บไซต์">':'<span class="help">ยังไม่ได้เลือกรูปภาพ</span>')+'</div><input type="file" accept="image/jpeg,image/png,image/webp" '+(editable?'':'disabled')+' onchange="uploadWebsiteImage(this,\'theme_bg_image_url\')"><input type="hidden" id="website-theme_bg_image_url" value="'+esc(v.theme_bg_image_url||'')+'"><div class="help">อัปโหลดภาพ JPG, PNG หรือ WEBP ไม่เกิน 5 MB</div><button type="button" class="btn btn-outline btn-small" style="margin-top:8px" onclick="clearWebsiteImage(\'theme_bg_image_url\')" '+(editable?'':'disabled')+'>นำรูปภาพออก</button></div><div class="field"><label>ดูดสีจากภาพที่อัปโหลด</label><p class="help">แตะตำแหน่งบนภาพเพื่อเลือกสีนั้นเป็นสีพื้นหลังเว็บไซต์</p><div id="website-theme-image-sampler" class="theme-image-sampler"><span class="help">อัปโหลดภาพก่อน แล้วแตะบนภาพเพื่อดูดสี</span></div><div id="website-theme-sample-result" class="help">ยังไม่ได้เลือกสีจากภาพ</div></div><div id="website-theme-live-preview" class="site-theme-live-preview"><strong>ตัวอย่างธีมเว็บไซต์</strong><span>CREAMYU SHOP · เลือกเกมที่ชอบได้เลย</span><button type="button">ตัวอย่างปุ่ม</button></div></div>';
}
function selectWebsiteTheme(id){
 const theme=WEBSITE_THEME_PRESETS.find(x=>x.id===id)||WEBSITE_THEME_PRESETS[0],select=document.getElementById('website-site_theme');
 if(select)select.value=theme.id;
 setWebsiteColor('theme_bg_color',theme.bg);
 document.querySelectorAll('.site-theme-choice').forEach(button=>button.classList.toggle('active',button.getAttribute('onclick')?.includes("'"+theme.id+"'")));
 updateWebsiteThemePreview();
}
function updateWebsiteThemePreview(){
 const id=document.getElementById('website-site_theme')?.value||'default',theme=WEBSITE_THEME_PRESETS.find(x=>x.id===id)||WEBSITE_THEME_PRESETS[0],color=document.getElementById('website-theme_bg_color')?.value||theme.bg,card=document.getElementById('website-theme-live-preview');
 if(card){card.style.background=color;card.style.color=theme.ink;card.style.borderColor=theme.border;const button=card.querySelector('button');if(button)button.style.background=theme.accent;}
}
function initWebsiteThemeImageSampler(url){
 const root=document.getElementById('website-theme-image-sampler');if(!root)return;
 if(!url){root.innerHTML='<span class="help">อัปโหลดภาพก่อน แล้วแตะบนภาพเพื่อดูดสี</span>';return;}
 root.innerHTML='<canvas id="website-theme-sampler-canvas" width="360" height="180" aria-label="แตะภาพเพื่อดูดสี"></canvas>';
 const canvas=document.getElementById('website-theme-sampler-canvas'),ctx=canvas.getContext('2d',{willReadFrequently:true}),img=new Image();
 img.onload=()=>{
  const scale=Math.min(canvas.width/img.naturalWidth,canvas.height/img.naturalHeight),width=img.naturalWidth*scale,height=img.naturalHeight*scale,left=(canvas.width-width)/2,top=(canvas.height-height)/2;
  ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,left,top,width,height);
  canvas.dataset.ready='1';canvas.dataset.imageRect=JSON.stringify({left,top,width,height});
 };
 img.onerror=()=>{root.innerHTML='<span class="help">ไม่สามารถเปิดภาพเพื่อดูดสีได้ กรุณาอัปโหลดภาพใหม่</span>';};
 img.src=url;
 canvas.onclick=event=>{
  if(canvas.dataset.ready!=='1')return;
  const rect=canvas.getBoundingClientRect(),px=(event.clientX-rect.left)/rect.width*canvas.width,py=(event.clientY-rect.top)/rect.height*canvas.height,draw=JSON.parse(canvas.dataset.imageRect||'{}');
  if(px<draw.left||py<draw.top||px>draw.left+draw.width||py>draw.top+draw.height)return;
  const pixel=ctx.getImageData(Math.floor(px),Math.floor(py),1,1).data,hex='#'+[pixel[0],pixel[1],pixel[2]].map(n=>n.toString(16).padStart(2,'0')).join('');
  setWebsiteColor('theme_bg_color',hex);
  const out=document.getElementById('website-theme-sample-result');
  if(out)out.innerHTML='สีที่เลือก <strong>'+hex+'</strong> <span style="display:inline-block;width:20px;height:20px;vertical-align:middle;border-radius:5px;background:'+hex+'"></span>';
 };
}
function applyWebsiteTheme(website){
 const theme=WEBSITE_THEME_PRESETS.find(x=>x.id===website.site_theme)||WEBSITE_THEME_PRESETS[0],bg=/^#[0-9a-f]{6}$/i.test(website.theme_bg_color||'')?website.theme_bg_color:theme.bg,image=String(website.theme_bg_image_url||'').startsWith('/media/')?website.theme_bg_image_url:'';
 document.body.dataset.siteTheme=theme.id;
 document.documentElement.style.setProperty('--site-bg-color',bg);
 document.documentElement.style.setProperty('--site-surface-color',theme.surface);
 document.documentElement.style.setProperty('--site-ink-color',theme.ink);
 document.documentElement.style.setProperty('--site-accent-color',theme.accent);
 document.documentElement.style.setProperty('--site-border-color',theme.border);
 document.documentElement.style.setProperty('--ink',theme.ink);
 document.documentElement.style.setProperty('--line',theme.border);
 document.documentElement.style.setProperty('--white',theme.surface);
 document.documentElement.style.setProperty('--soft',bg);
 document.documentElement.style.setProperty('--pink',theme.accent);
 document.documentElement.style.setProperty('--purple',theme.accent);
 document.body.style.backgroundColor=bg;
 document.body.style.backgroundImage=image?'url("'+image+'")':'none';
 document.body.style.backgroundSize='cover';document.body.style.backgroundPosition='center top';document.body.style.backgroundAttachment='fixed';document.body.style.backgroundRepeat='no-repeat';
 mountWebsiteThemeEffect(theme.effect);
}
function mountWebsiteThemeEffect(effect){
 let root=document.getElementById('site-theme-effects');if(!root){root=document.createElement('div');root.id='site-theme-effects';root.className='site-theme-effects';document.body.appendChild(root);}
 if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)effect='none';
 if(effect==='none'){root.innerHTML='';root.style.display='none';return;}
 root.style.display='block';
 const chars={snow:['❄','❅','❆'],petals:['✿','❀','❁'],sparkles:['✦','✧','⋆'],stars:['✦','✧','★'],hearts:['♥','♡'],confetti:['✦','●','◆'],bats:['🦇'],bubbles:['○','◌'],leaves:['🍂','🍁'],sunshine:['✦','☀']},items=chars[effect]||[];
 root.innerHTML=Array.from({length:effect==='snow'?36:20},(_,n)=>{const left=(n*37+13)%100,duration=(effect==='snow'?7:9)+(n%9),delay=-(n%13),size=(effect==='snow'?10:10)+(n%14);return '<span class="site-theme-particle" style="left:'+left+'%;animation-duration:'+duration+'s;animation-delay:'+delay+'s;font-size:'+size+'px">'+items[n%items.length]+'</span>';}).join('');
}
async function loadAdminWebsiteSettings(){
 const box=document.getElementById('admin-website-settings-form');if(!box)return;
 try{
  const d=await api('/api/admin/website-settings'),v=d.settings||{},editable=canAdmin('website.settings.edit');
  const imageCard=(field,title,description,dimension)=>'<div class="panel-card" style="padding:15px;margin:0 0 14px"><h3 style="margin:0 0 5px">'+title+'</h3><p class="help">'+description+'</p><div id="website-'+field+'-preview" class="website-image-preview">'+(v[field]?'<img src="'+esc(v[field])+'" alt="ตัวอย่างรูปภาพ">':'<span class="help">ยังไม่ได้เลือกรูปภาพ</span>')+'</div><div class="field"><label>เลือกรูปภาพจากเครื่อง</label><input type="file" accept="image/jpeg,image/png,image/webp" '+(editable?'':'disabled')+' onchange="uploadWebsiteImage(this,&quot;'+field+'&quot;)"></div><input type="hidden" id="website-'+field+'" value="'+esc(v[field]||'')+'"><div class="help" id="website-'+field+'-status"></div><div class="help">ขนาดแนะนำ '+dimension+' · JPG, PNG หรือ WEBP · ไม่เกิน 5 MB</div><button type="button" class="btn btn-outline btn-small" style="margin-top:9px" '+(editable?'':'disabled')+' onclick="clearWebsiteImage(&quot;'+field+'&quot;)">นำรูปภาพออก</button></div>';
  const colorCard=(key,title,value,palette)=>'<div class="panel-card" style="padding:14px;margin:12px 0"><strong>'+title+'</strong><div class="website-color-row" style="margin-top:9px"><input id="website-picker-'+key+'" type="color" value="'+esc(value)+'" '+(editable?'':'disabled')+' oninput="setWebsiteColor(&quot;'+key+'&quot;,this.value)"><input id="website-text-'+key+'" value="'+esc(value)+'" '+(editable?'':'disabled')+' maxlength="7" aria-label="รหัสสี '+title+'" oninput="setWebsiteColor(&quot;'+key+'&quot;,this.value)" class="field" style="margin:0"></div><input type="hidden" id="website-'+key+'" value="'+esc(value)+'">'+websitePaletteHtml(key,palette)+'</div>';
  const heroAppearance='<div class="panel-card" style="padding:15px;margin:14px 0"><h3 style="margin:0 0 5px">ปรับแต่งพื้นหลังกรอบหน้าแรก</h3><p class="help">ภาพจะเต็มพื้นที่กรอบ และข้อความกับปุ่มจะอยู่ด้านหน้า เลือกโทนสีอ่อนหรือเข้ม ปรับความโปร่งแสงและซูมภาพได้</p><div class="field"><label>โทนสีพื้นหลัง</label><select id="website-hero-overlay-mode" onchange="setWebsiteHeroPreset(this.value)" '+(editable?'':'disabled')+'><option value="light" '+((v.hero_bg_overlay_color||'#ffffff')==='#ffffff'?'selected':'')+'>สีอ่อน</option><option value="dark" '+((v.hero_bg_overlay_color||'')==='#17121d'?'selected':'')+'>สีเข้ม</option><option value="custom">กำหนดสีเอง</option></select></div>'+
   websiteHeroColorControl('hero_bg_overlay_color','สีที่ซ้อนทับบนภาพ',v.hero_bg_overlay_color||'#ffffff',editable)+
   websiteHeroRange('hero_bg_overlay_opacity','ความทึบของสีซ้อนทับ',Number(v.hero_bg_overlay_opacity??20),0,95,1,'%',editable)+
   websiteHeroRange('hero_bg_zoom','ขนาดภาพพื้นหลัง',Number(v.hero_bg_zoom)||100,80,180,5,'%',editable)+
   '<div class="field"><label>ตำแหน่งภาพพื้นหลัง</label><select id="website-hero_bg_position" onchange="updateWebsiteHeroPreview()" '+(editable?'':'disabled')+'><option value="center" '+((v.hero_bg_position||'center')==='center'?'selected':'')+'>ตรงกลาง</option><option value="top" '+(v.hero_bg_position==='top'?'selected':'')+'>ด้านบน</option><option value="bottom" '+(v.hero_bg_position==='bottom'?'selected':'')+'>ด้านล่าง</option><option value="left" '+(v.hero_bg_position==='left'?'selected':'')+'>ด้านซ้าย</option><option value="right" '+(v.hero_bg_position==='right'?'selected':'')+'>ด้านขวา</option></select></div></div>'+
   '<div class="panel-card" style="padding:15px;margin:14px 0"><h3 style="margin:0 0 5px">ปรับแต่งข้อความบนกรอบ</h3><p class="help">ตั้งค่าสีและขนาดหัวข้อกับคำอธิบายได้แยกกัน</p>'+
   websiteHeroColorControl('hero_title_color','สีหัวข้อ CREAMYU SHOP',v.hero_title_color||'#2d2334',editable)+
   websiteHeroRange('hero_title_size','ขนาดหัวข้อ',Number(v.hero_title_size)||50,28,56,1,' px',editable)+
   websiteHeroWeightControl('hero_title_weight','ความหนาหัวข้อ',v.hero_title_weight??700,editable)+
   websiteHeroColorControl('hero_copy_color','สีคำอธิบาย',v.hero_copy_color||'#65596d',editable)+
   websiteHeroRange('hero_copy_size','ขนาดคำอธิบาย',Number(v.hero_copy_size)||15,13,22,1,' px',editable)+
   websiteHeroWeightControl('hero_copy_weight','ความหนาคำอธิบาย',v.hero_copy_weight??500,editable)+'</div>'+
   '<div class="panel-card" style="padding:15px;margin:14px 0"><h3 style="margin:0 0 5px">ปรับแต่งปุ่ม</h3><p class="help">ปรับขนาดปุ่มและความโปร่งแสงของพื้นหลังได้</p>'+
   websiteHeroRange('hero_button_scale','ขนาดปุ่ม',Number(v.hero_button_scale)||100,80,130,5,'%',editable)+
   websiteHeroWeightControl('hero_button_weight','ความหนาข้อความบนปุ่ม',v.hero_button_weight??600,editable)+
   websiteHeroRange('primary_button_opacity','ความทึบปุ่มเลือกเกม',Number(v.primary_button_opacity??100),20,100,5,'%',editable)+
   websiteHeroRange('secondary_button_opacity','ความทึบปุ่มตรวจสอบออเดอร์',Number(v.secondary_button_opacity??100),20,100,5,'%',editable)+'</div>';

  box.innerHTML='<form id="website-settings-form">'+
   imageCard('brand_icon_url','ภาพแทนไอคอนข้างชื่อ CREAMYU','ภาพนี้จะแทนไอคอนรูปจอยเกมบนแถบเมนูด้านบน แนะนำภาพสี่เหลี่ยมพื้นหลังโปร่งใส','512 × 512 px')+
   imageCard('hero_image_url','ภาพพื้นหลังกรอบหลักหน้าแรก','ภาพนี้จะแสดงเต็มพื้นที่กรอบ CREAMYU SHOP โดยข้อความและปุ่มยังอยู่ด้านหน้า สามารถปรับโทนสี ความโปร่งแสง ขนาดภาพ และตำแหน่งได้ด้านล่าง','1200 × 800 px หรือ 1600 × 900 px')+siteThemeEditor(v,editable)+
   '<div class="panel-card" style="padding:15px;margin-bottom:14px"><h3 style="margin:0 0 5px">สีปุ่มหน้าแรก</h3><p class="help">เลือกได้จากชุดสีปกติ สีพาสเทล หรือแตะช่องสีเพื่อเลือกสีอื่นได้ทุกเฉด</p>'+
   colorCard('primary_button_bg','สีพื้นหลังปุ่มเลือกเกม',v.primary_button_bg||'#b97794','all')+
   colorCard('primary_button_text','สีข้อความปุ่มเลือกเกม',v.primary_button_text||'#ffffff','all')+
   colorCard('secondary_button_bg','สีพื้นหลังปุ่มตรวจสอบออเดอร์',v.secondary_button_bg||'#ffffff','all')+
   colorCard('secondary_button_text','สีข้อความปุ่มตรวจสอบออเดอร์',v.secondary_button_text||'#675b69','all')+
   '<div class="panel-card" style="background:#faf7f9;padding:13px;margin-top:12px"><strong>ตัวอย่างปุ่ม</strong><div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:12px"><button type="button" id="website-primary-preview" class="btn btn-primary">เลือกเกมที่ต้องการ <i class="fa-solid fa-arrow-right"></i></button><button type="button" id="website-secondary-preview" class="btn btn-outline">ตรวจสอบออเดอร์</button></div></div></div>'+
   heroAppearance+
   '<div class="panel-card" style="padding:15px;margin:14px 0"><h3 style="margin:0 0 10px">ตัวอย่างกรอบหน้าแรก</h3><div class="hero" style="padding:0"><div class="hero-card has-custom-background" id="website-hero-live-preview" style="min-height:300px;padding:30px"><div class="hero-copy"><h1>CREAMYU SHOP</h1><p>เลือกเกม เลือกแพ็กเกจ แล้วสั่งซื้อได้ในไม่กี่ขั้นตอน ตรวจสอบสถานะคำสั่งซื้อได้จากบัญชีของคุณ</p><div class="hero-actions"><button type="button" id="website-primary-preview-copy" class="btn btn-primary">เลือกเกมที่ต้องการ <i class="fa-solid fa-arrow-right"></i></button><button type="button" id="website-secondary-preview-copy" class="btn btn-outline">ตรวจสอบออเดอร์</button></div></div></div></div></div>'+
   '<button class="btn btn-primary" style="width:100%" '+(editable?'':'disabled')+'>บันทึกการตั้งค่าเว็บไซต์</button></form>';
  ['primary_button_bg','primary_button_text','secondary_button_bg','secondary_button_text'].forEach(key=>{
   const picker=document.getElementById('website-picker-'+key),text=document.getElementById('website-text-'+key);
   if(picker)picker.addEventListener('input',()=>setWebsiteColor(key,picker.value));
   if(text)text.addEventListener('change',()=>setWebsiteColor(key,text.value));
  });
  updateWebsiteColorPreview();
  const mainPrimary=document.getElementById('website-primary-preview'),mainSecondary=document.getElementById('website-secondary-preview');
  const copyPrimary=document.getElementById('website-primary-preview-copy'),copySecondary=document.getElementById('website-secondary-preview-copy');
  if(copyPrimary&&mainPrimary){copyPrimary.style.background=mainPrimary.style.background;copyPrimary.style.color=mainPrimary.style.color}
  if(copySecondary&&mainSecondary){copySecondary.style.background=mainSecondary.style.background;copySecondary.style.color=mainSecondary.style.color}
  updateWebsiteHeroPreview();
  initWebsiteThemeImageSampler(v.theme_bg_image_url||'');
  updateWebsiteThemePreview();
  document.getElementById('website-settings-form').onsubmit=async e=>{
   e.preventDefault();
   const value=key=>document.getElementById('website-'+key)?.value||'';
   const body={
    brand_icon_url:value('brand_icon_url'),hero_image_url:value('hero_image_url'),theme_bg_color:value('theme_bg_color'),theme_bg_image_url:value('theme_bg_image_url'),site_theme:value('site_theme')||'default',
    primary_button_bg:value('primary_button_bg'),primary_button_text:value('primary_button_text'),
    secondary_button_bg:value('secondary_button_bg'),secondary_button_text:value('secondary_button_text'),
    hero_bg_overlay_color:value('hero_bg_overlay_color'),hero_bg_overlay_opacity:value('hero_bg_overlay_opacity'),
    hero_bg_zoom:value('hero_bg_zoom'),hero_bg_position:value('hero_bg_position'),
    hero_title_color:value('hero_title_color'),hero_copy_color:value('hero_copy_color'),
    hero_title_size:value('hero_title_size'),hero_copy_size:value('hero_copy_size'),
    hero_button_scale:value('hero_button_scale'),hero_title_weight:value('hero_title_weight'),hero_copy_weight:value('hero_copy_weight'),hero_button_weight:value('hero_button_weight'),primary_button_opacity:value('primary_button_opacity'),
    secondary_button_opacity:value('secondary_button_opacity')
   };
   try{await api('/api/admin/website-settings',{method:'PUT',body:JSON.stringify(body)});notify('บันทึกการตั้งค่าเว็บไซต์แล้ว');loadAdminWebsiteSettings();loadPublicSettings()}
   catch(error){notify(error.message||'บันทึกการตั้งค่าไม่สำเร็จ')}
  };
 }catch(error){box.innerHTML='<div class="notice-box">'+esc(error.message||'ไม่สามารถโหลดการตั้งค่าเว็บไซต์ได้')+'</div>'}
}

async function uploadPaymentQr(input,hiddenId,previewId){
 const file=input.files?.[0];if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){
  input.value='';notify('รองรับ JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB');return;
 }
 try{
  const result=await uploadImageFile(file);
  const hidden=document.getElementById(hiddenId),preview=document.getElementById(previewId);
  if(hidden)hidden.value=result.url;
  if(preview)preview.outerHTML='<img id="'+previewId+'" class="payment-qr-preview" src="'+esc(result.url)+'" alt="QR Code">';
  notify('อัปโหลด QR แล้ว กรุณากดบันทึกช่องทางการชำระเงิน');
 }catch(error){input.value='';notify(error.message||'อัปโหลด QR ไม่สำเร็จ')}
}
function clearPaymentQr(hiddenId,wrapId){
 const hidden=document.getElementById(hiddenId),wrap=document.getElementById(wrapId);
 if(hidden)hidden.value='';
 if(wrap)wrap.innerHTML='<div id="'+(hiddenId==='promptpay_qr_url'?'promptpay-qr-preview':'truemoney-qr-preview')+'" class="help">นำ QR ออกจากหน้าชำระเงินแล้ว (กดบันทึกเพื่อยืนยัน)</div>';
}
function copyPaymentValue(value,label){
 const textValue=String(value||'').trim();if(!textValue){notify('ไม่มีข้อมูลให้คัดลอก');return}
 const done=()=>notify('คัดลอก'+(label||'ข้อมูล')+'แล้ว');
 if(navigator.clipboard?.writeText){navigator.clipboard.writeText(textValue).then(done).catch(()=>fallbackCopyPayment(textValue,label,done));return}
 fallbackCopyPayment(textValue,label,done);
}
function fallbackCopyPayment(value,label,done){
 const area=document.createElement('textarea');area.value=value;area.setAttribute('readonly','');area.style.position='fixed';area.style.opacity='0';area.style.left='-9999px';document.body.appendChild(area);area.select();
 try{if(document.execCommand('copy'))done();else notify('ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง')}catch(error){notify('ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง')}finally{area.remove()}
}
function renderPaymentMethods(payment){
 const p=payment||{},cards=[];
 const copyButton=(value,label)=>'<button type="button" class="payment-copy-btn" title="คัดลอก'+label+'" aria-label="คัดลอก'+label+'" onclick="copyPaymentValue(this.dataset.copyValue,this.dataset.copyLabel)" data-copy-value="'+esc(value)+'" data-copy-label="'+esc(label)+'"><i class="fa-regular fa-copy"></i></button>';
 const copyRow=(label,value)=>value?'<div class="payment-copy-row"><span>'+label+'<br><strong>'+esc(value)+'</strong></span>'+copyButton(value,label)+'</div>':'';
 if(p.promptpay_id||p.promptpay_qr_url){
  cards.push('<div class="payment-method-card"><h3><i class="fa-solid fa-qrcode"></i> พร้อมเพย์</h3>'+(p.promptpay_qr_url?'<img class="payment-method-qr" src="'+esc(p.promptpay_qr_url)+'" alt="QR Code พร้อมเพย์">':'')+copyRow('เลขพร้อมเพย์',p.promptpay_id)+'<p class="payment-note">โอนเงินตามยอดที่แสดงในคำสั่งซื้อหรือรายการเติมเครดิต</p></div>');
 }
 if(p.bank_code||p.bank_name||p.bank_account_number||p.bank_account_name){
  const bank=bankByCode(p.bank_code)||findBankByName(p.bank_name);
  const bankLabel=bank?.name||p.bank_name||'บัญชีธนาคาร';
  cards.push('<div class="payment-method-card"><div class="payment-bank-brand">'+bankLogo(bank,'payment-bank-logo')+'<div><strong>'+esc(bankLabel)+'</strong><div class="help">'+esc(bank?.english||'บัญชีธนาคาร')+'</div></div></div>'+copyRow('เลขบัญชี',p.bank_account_number)+(p.bank_account_name?'<div class="payment-copy-row"><span>ชื่อบัญชี<br><strong>'+esc(p.bank_account_name)+'</strong></span></div>':'')+'</div>');
 }
 if(p.truemoney_phone||p.truemoney_account_name||p.truemoney_qr_url){
  cards.push('<div class="payment-method-card"><div class="payment-wallet-brand"><img class="payment-wallet-logo" src="'+esc('https://www.truemoney.com/wp-content/uploads/2021/01/truemoney-wallet-logo-300x300-1.jpg')+'" alt="TrueMoney Wallet" loading="lazy"><div><strong>TrueMoney Wallet</strong><div class="help">ชำระเงินผ่านทรูมันนี่ วอลเล็ท</div></div></div>'+(p.truemoney_qr_url?'<img class="payment-method-qr" src="'+esc(p.truemoney_qr_url)+'" alt="QR Code TrueMoney Wallet">':'')+copyRow('เบอร์ TrueMoney Wallet',p.truemoney_phone)+(p.truemoney_account_name?'<div class="payment-copy-row"><span>ชื่อบัญชี<br><strong>'+esc(p.truemoney_account_name)+'</strong></span></div>':'')+'</div>');
 }
 return cards.length?'<div class="payment-methods"><h3 style="margin:3px 0">ช่องทางการชำระเงิน</h3>'+cards.join('')+'</div>':'<div class="notice-box">ยังไม่มีการตั้งค่าช่องทางการชำระเงิน กรุณาติดต่อแอดมิน</div>';
}
async function getPublicPaymentSettings(){try{return (await api('/api/public-settings')).payment||{}}catch{return {}}}
async function loadIntegrations(){const box=document.getElementById('admin-integration-panel');if(!box)return;box.innerHTML='<div class="panel-card"><h3>24Term — ระบบเติมเกม</h3><p class="section-sub">ระบบรองรับการดึงรายการเกม/แพ็กเกจและส่งคำสั่งเติมผ่าน Worker Secret <code>TERM24_API_KEY</code> โดยใช้เลขออเดอร์เป็น reference ป้องกันการส่งซ้ำ</p><button class="btn btn-primary btn-small" onclick="sync24Term()">ตรวจสอบการเชื่อมต่อและดึงเกม</button><div id="provider-result" style="margin-top:12px"></div></div><div class="panel-card" style="margin-top:12px"><h3>Thunder — QR พร้อมเพย์</h3><p class="section-sub">สร้าง QR ผ่าน Thunder API v1 โดยเก็บคีย์ไว้ใน Worker Secret <code>THUNDER_API_KEY</code> การตรวจสลิปยังเป็นการให้แอดมินตรวจเองในระยะนี้</p></div><div class="panel-card" style="margin-top:12px"><h3>Google Sign-in</h3><p class="section-sub">ตั้งค่า Worker Variable <code>GOOGLE_CLIENT_ID</code> และเพิ่มโดเมนเว็บไซต์ใน Google OAuth Client ที่อนุญาต</p></div><div class="panel-card" style="margin-top:12px"><h3>การเข้ารหัสข้อมูลผู้เล่น</h3><p class="section-sub">ก่อนเพิ่มช่องข้อมูลประเภท Password ให้สร้าง Worker Secret ชื่อ <code>PLAYER_DATA_ENCRYPTION_KEY</code> เป็นรหัสเลขฐานสิบหก 64 ตัวอักษร ข้อมูลรหัสผ่านจะเข้ารหัส AES-GCM ก่อนบันทึก และต้องเก็บกุญแจนี้สำรองอย่างปลอดภัย</p></div>'}
async function sync24Term(){const box=document.getElementById('provider-result');box.textContent='กำลังเชื่อมต่อ...';try{const d=await api('/api/admin/integrations/24term/products');box.innerHTML='<div class="notice-box">เชื่อมต่อสำเร็จ พบรายการเกม '+d.products.length+' รายการ จาก 24Term</div><div class="table-wrap" style="margin-top:10px"><table class="data-table"><thead><tr><th>เกม</th><th>Product Code</th><th>ราคาต่ำสุด</th><th></th></tr></thead><tbody>'+d.products.map(p=>'<tr><td>'+esc(p.name)+'</td><td>'+esc(p.product_code)+'</td><td>'+money(Math.round(Number(p.min_price||0)*100))+'</td><td><button class="btn btn-soft btn-small" onclick="view24Product(&quot;'+esc(p.product_code)+'&quot;)">ดูแพ็กเกจ / นำเข้า</button></td></tr>').join('')+'</tbody></table></div>'}catch(e){box.innerHTML='<div class="notice-box">'+esc(e.message)+'</div>'}}
async function view24Product(code){
 try{
  const [d,g]=await Promise.all([api('/api/admin/integrations/24term/products/detail?product_code='+encodeURIComponent(code)),api('/api/admin/games')]);
  const options=g.games.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('');
  showModal('<h2>นำเข้าแพ็กเกจจาก 24Term</h2><p class="modal-desc">'+esc(d.product.name)+' · Product Code '+esc(code)+'</p><div class="field"><label>เกมใน CREAMYU ที่ต้องการเชื่อม</label><select id="import-game">'+options+'</select></div><div class="field"><label>บวกเพิ่มจากราคาทุน (บาท / แพ็กเกจ)</label><input id="import-margin" type="number" min="0" step=".01" value="0"></div><div class="notice-box">ระบบจะนำราคาจาก 24Term ไปบันทึกเป็นราคาทุน และตั้งราคาขายเริ่มต้นเท่ากับราคาทุน + ค่าบวกเพิ่ม คุณสามารถแก้ไขราคาขายและราคาตัวแทนภายหลังได้</div><div class="field"><label>แพ็กเกจที่พบ ('+d.packages.length+')</label><div style="max-height:230px;overflow:auto">'+d.packages.map(p=>'<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f0e7f1"><span>'+esc(p.name)+'</span><strong>'+money(Math.round(p.price*100))+'</strong></div>').join('')+'</div></div><button class="btn btn-primary" style="width:100%" onclick="import24ProductPackages(&quot;'+esc(code)+'&quot;)">นำเข้า '+d.packages.length+' แพ็กเกจ</button>');
 }catch(e){notify(e.message)}
}
async function import24ProductPackages(code){
 const gameId=document.getElementById('import-game').value,margin=Number(document.getElementById('import-margin').value||0);
 if(!gameId||!Number.isFinite(margin)||margin<0){notify('กรุณาตรวจสอบเกมและราคาที่บวกเพิ่ม');return}
 try{
  const d=await api('/api/admin/integrations/24term/products/detail?product_code='+encodeURIComponent(code));
  let count=0;
  for(const p of d.packages){
   const cost=Math.round(Number(p.price)*100),retail=cost+Math.round(margin*100);
   await api('/api/admin/games/'+encodeURIComponent(gameId)+'/packages',{method:'POST',body:JSON.stringify({name:p.name,detail:'นำเข้าจาก 24Term',retail_price_satang:retail,agent_price_satang:0,cost_satang:cost,provider:'24term',provider_product_code:code,provider_package_id:p.package_id,active:true})});
   count++;
  }
  closeModal();notify('นำเข้า '+count+' แพ็กเกจเรียบร้อยแล้ว');loadAdminGames();adminTab('games');
 }catch(e){notify(e.message)}
}
function scrollToHow(){document.getElementById('how')?.scrollIntoView({behavior:'smooth'})}function scrollToContact(){document.getElementById('contact')?.scrollIntoView({behavior:'smooth'})}

const POST_REACTION_TYPES=[
 {id:"like",symbol:"👍",label:"ถูกใจ"},
 {id:"love",symbol:"❤️",label:"รักเลย"},
 {id:"haha",symbol:"😂",label:"ฮ่า ๆ"},
 {id:"wow",symbol:"😮",label:"ว้าว"},
 {id:"sad",symbol:"😢",label:"เศร้า"},
 {id:"angry",symbol:"😡",label:"โกรธ"}
];
let postReactionPressTimer=null,postReactionLongPressTarget="",postReactionLongPressAt=0,postReactionGesture=null,postReactionSuppressClickTarget="",postReactionSuppressClickAt=0,postEditorState=null,postReturnUrl="";
function postDate(value){
 if(!value)return "เมื่อสักครู่";
 const raw=String(value).trim();
 const normalized=raw.includes("T")?raw:raw.replace(" ","T")+"Z";
 const date=new Date(normalized);
 return Number.isFinite(date.getTime())?date.toLocaleString("th-TH",{timeZone:"Asia/Bangkok",dateStyle:"medium",timeStyle:"short"}):raw;
}
function postAvatar(url,name){
 return url?'<span class="post-avatar"><img src="'+esc(url)+'" alt=""></span>':'<span class="post-avatar">'+esc(String(name||"C").slice(0,1).toUpperCase())+'</span>';
}
function postImageGrid(images){
 const list=(images||[]).map(x=>x.url||x.image_url).filter(Boolean);
 if(!list.length)return "";
 return '<div class="post-image-grid '+(list.length===1?'single':'')+'">'+list.map(url=>'<img src="'+esc(url)+'" alt="รูปภาพในโพสต์" loading="lazy">').join('')+'</div>';
}
function postReactionPicker(kind,id,postId){
 return '<div class="post-reaction-picker" id="post-reaction-picker-'+kind+'-'+id+'">'+POST_REACTION_TYPES.map(r=>'<button type="button" data-reaction="'+r.id+'" title="'+r.label+'" aria-label="'+r.label+'" onclick="selectPostReaction(&quot;'+kind+'&quot;,&quot;'+esc(postId)+'&quot;,&quot;'+esc(id)+'&quot;,&quot;'+r.id+'&quot;)">'+r.symbol+'</button>').join('')+'</div>';
}
function postReactionAction(kind,id,postId,current){
 const selected=POST_REACTION_TYPES.find(x=>x.id===current);
 const text=selected?selected.symbol+" "+selected.label:"ถูกใจ";
 const icon=selected?"":'<i class="fa-regular fa-thumbs-up" aria-hidden="true"></i>';
 return '<div class="post-reaction-wrap"><button type="button" class="post-action-button '+(current?'active':'')+'" onpointerdown="startPostReactionHold(&quot;'+kind+'&quot;,&quot;'+esc(id)+'&quot;,&quot;'+esc(postId)+'&quot;,event)" oncontextmenu="return false" onclick="clickPostReaction(&quot;'+kind+'&quot;,&quot;'+esc(id)+'&quot;,&quot;'+esc(postId)+'&quot;)">'+icon+'<span>'+esc(text)+'</span></button>'+postReactionPicker(kind,id,postId)+'</div>';
}
function cancelPostReactionHold(){
 if(postReactionPressTimer){clearTimeout(postReactionPressTimer);postReactionPressTimer=null}
}
function closePostReactionPickers(){
 document.querySelectorAll(".post-reaction-picker").forEach(picker=>{
  picker.style.display="none";
  picker.querySelectorAll("button.is-selected").forEach(button=>button.classList.remove("is-selected"));
 });
}
function reactionAtPointer(picker,event){
 if(!picker)return null;
 const buttons=Array.from(picker.querySelectorAll("button[data-reaction]"));
 if(!buttons.length)return null;
 const direct=document.elementFromPoint(event.clientX,event.clientY)?.closest?.(".post-reaction-picker button[data-reaction]");
 if(direct&&picker.contains(direct))return direct.dataset.reaction||null;
 const rect=picker.getBoundingClientRect();
 const nearY=event.clientY>=rect.top-48&&event.clientY<=rect.bottom+76;
 if(!nearY||event.clientX<rect.left-6||event.clientX>rect.right+6)return null;
 const cell=(rect.width||1)/buttons.length;
 const index=Math.max(0,Math.min(buttons.length-1,Math.floor((event.clientX-rect.left)/cell)));
 return buttons[index]?.dataset.reaction||null;
}
function bindPostReactionDismiss(){
 if(window.__creamyuPostReactionDismissBound)return;
 document.addEventListener("pointerdown",event=>{
  if(event.target?.closest?.(".post-reaction-wrap,.post-reaction-picker"))return;
  closePostReactionPickers();
  postReactionLongPressTarget="";
  postReactionLongPressAt=0;
 },true);
 document.addEventListener("pointermove",event=>{
  const gesture=postReactionGesture;
  if(!gesture||gesture.pointerId!==event.pointerId)return;
  if(!gesture.activated){
   const dx=event.clientX-gesture.startX,dy=event.clientY-gesture.startY;
   if(Math.hypot(dx,dy)>14)cancelPostReactionHold();
   return;
  }
  event.preventDefault();
  const picker=document.getElementById("post-reaction-picker-"+gesture.kind+"-"+gesture.id);
  if(!picker)return;
  const selected=reactionAtPointer(picker,event);
  gesture.selected=selected;
  picker.querySelectorAll("button[data-reaction]").forEach(button=>button.classList.toggle("is-selected",button.dataset.reaction===selected));
 },{capture:true,passive:false});
 document.addEventListener("pointerup",event=>{
  const gesture=postReactionGesture;
  if(gesture&&gesture.pointerId===event.pointerId){
   cancelPostReactionHold();
   postReactionGesture=null;
   if(gesture.activated){
    event.preventDefault();
    event.stopPropagation();
    postReactionSuppressClickTarget=gesture.kind+":"+gesture.id;
    postReactionSuppressClickAt=Date.now();
    const reaction=gesture.selected;
    closePostReactionPickers();
    postReactionLongPressTarget="";
    postReactionLongPressAt=0;
    if(reaction)selectPostReaction(gesture.kind,gesture.postId,gesture.id,reaction);
    return;
   }
   postReactionLongPressTarget="";
   postReactionLongPressAt=0;
  }
  if(event.target?.closest?.(".post-reaction-picker"))return;
  closePostReactionPickers();
 },true);
 document.addEventListener("pointercancel",()=>{
  cancelPostReactionHold();
  postReactionGesture=null;
  closePostReactionPickers();
  postReactionLongPressTarget="";
  postReactionLongPressAt=0;
 },true);
 window.__creamyuPostReactionDismissBound=true;
}
bindPostReactionDismiss();
function startPostReactionHold(kind,id,postId,event){
 cancelPostReactionHold();
 closePostReactionPickers();
 postReactionLongPressTarget="";
 postReactionLongPressAt=0;
 postReactionGesture={
  kind,id,postId,
  pointerId:Number.isFinite(event?.pointerId)?event.pointerId:-1,
  startX:Number(event?.clientX||0),
  startY:Number(event?.clientY||0),
  activated:false,
  selected:null
 };
 postReactionPressTimer=setTimeout(()=>{
  const gesture=postReactionGesture;
  if(!gesture||gesture.kind!==kind||gesture.id!==id)return;
  gesture.activated=true;
  postReactionLongPressTarget=kind+":"+id;
  postReactionLongPressAt=Date.now();
  const picker=document.getElementById("post-reaction-picker-"+kind+"-"+id);
  if(picker)picker.style.display="flex";
 },480);
}
function clickPostReaction(kind,id,postId){
 const key=kind+":"+id;
 if(postReactionSuppressClickTarget===key&&Date.now()-postReactionSuppressClickAt<1200){
  postReactionSuppressClickTarget="";
  return;
 }
 if(postReactionLongPressTarget===key&&Date.now()-postReactionLongPressAt<1200){
  postReactionLongPressTarget="";
  postReactionLongPressAt=0;
  return;
 }
 postReactionLongPressTarget="";
 postReactionLongPressAt=0;
 selectPostReaction(kind,postId,id,"like");
}
async function selectPostReaction(kind,postId,id,reaction){
 postReactionLongPressTarget="";
 postReactionLongPressAt=0;
 const picker=document.getElementById("post-reaction-picker-"+kind+"-"+id);if(picker)picker.style.display="none";
 if(!state.user){notify("กรุณาเข้าสู่ระบบก่อนกดรีแอ็กชัน");go("signin");return}
 try{
  await api(kind==="post"?"/api/posts/"+encodeURIComponent(postId)+"/reactions":"/api/posts/"+encodeURIComponent(postId)+"/comments/"+encodeURIComponent(id)+"/reactions",{method:"POST",body:JSON.stringify({reaction_type:reaction})});
  if(kind==="post"){
   if(document.getElementById("single-post-content"))await showPostPage(postId);
   else await loadPublicPosts();
  }else await loadPostComments(postId);
 }catch(error){notify(error.message||"ไม่สามารถบันทึกรีแอ็กชันได้")}
}
function postReactionSummary(counts){
 const total=Object.values(counts||{}).reduce((sum,n)=>sum+Number(n||0),0);
 if(!total)return "";
 const symbols=["like","love","haha","wow","sad","angry"].filter(k=>counts[k]).map(k=>POST_REACTION_TYPES.find(r=>r.id===k)?.symbol).filter(Boolean).join(" ");
 return '<div class="post-reaction-summary"><span>'+symbols+'</span><span>'+total+' รีแอ็กชัน</span></div>';
}
function postCardMarkup(post,adminMode=false,standalone=false){
 const id=String(post.id),images=post.images||[],reactions=post.reaction_counts||{};
 const menu=adminMode?'<button type="button" class="post-menu-button" aria-label="เมนูโพสต์" onclick="showAdminPostMenu(&quot;'+esc(id)+'&quot;,'+(!!post.is_pinned)+','+(!!post.is_archived)+')">⋯</button>':'<button type="button" class="post-menu-button" aria-label="แชร์โพสต์" onclick="sharePost(&quot;'+esc(id)+'&quot;)"><i class="fa-solid fa-share-nodes"></i></button>';
 const commentCount=Number(post.comments_count||0);
 const commentAction=standalone
  ?'<button type="button" class="post-action-button comment-action" onclick="scrollToPostComments(&quot;'+esc(id)+'&quot;)"><i class="fa-regular fa-comment"></i><span class="post-action-label">แสดงความคิดเห็น</span>'+(commentCount?'<span class="post-comment-count">('+commentCount+')</span>':'')+'</button>'
  :'<button type="button" class="post-action-button comment-action" onclick="openPostPage(&quot;'+esc(id)+'&quot;)"><i class="fa-regular fa-comment"></i><span class="post-action-label">แสดงความคิดเห็น</span>'+(commentCount?'<span class="post-comment-count">('+commentCount+')</span>':'')+'</button>';
 return '<article class="post-card '+(standalone?'post-card-standalone':'')+'" id="post-card-'+esc(id)+'"><div class="post-head">'+postAvatar(post.author_avatar_url,post.author_name_snapshot||"CREAMYU")+'<div class="post-author"><strong>'+esc(post.author_name_snapshot||"CREAMYU")+(post.author_role==="admin"?' <span class="status ok">ร้านค้า</span>':'')+'</strong><span class="post-meta">'+postDate(post.created_at)+(post.is_pinned?' · <span class="post-pinned-label"><i class="fa-solid fa-thumbtack"></i> ปักหมุด</span>':'')+'</span></div>'+menu+'</div><div class="post-content">'+esc(post.content||"").replace(/\n/g,"<br>")+'</div>'+postImageGrid(images)+postReactionSummary(reactions)+'<div class="post-actions">'+postReactionAction("post",id,id,post.viewer_reaction)+commentAction+'<button type="button" class="post-action-button" onclick="sharePost(&quot;'+esc(id)+'&quot;)"><i class="fa-solid fa-share"></i> แชร์</button></div><div class="post-comments" id="post-comments-'+esc(id)+'" style="display:'+(standalone?'block':'none')+'">'+(standalone?'<h3 class="post-comments-heading">ความคิดเห็น'+(commentCount?' ('+commentCount+')':'')+'</h3>':'')+'<div id="post-comments-list-'+esc(id)+'"><div class="help">กำลังโหลดความคิดเห็น...</div></div>'+(!state.user?'<div class="post-composer"><button class="btn btn-outline" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบเพื่อแสดงความคิดเห็น</button></div>':'<div class="post-composer"><textarea id="post-comment-text-'+esc(id)+'" maxlength="3000" placeholder="เขียนความคิดเห็น..."></textarea><div class="post-composer-footer"><label class="btn btn-outline btn-small"><i class="fa-regular fa-image"></i> เพิ่มรูป<input id="post-comment-file-'+esc(id)+'" type="file" accept="image/jpeg,image/png,image/webp" hidden></label><select id="post-comment-order-'+esc(id)+'"><option value="">แนบคำสั่งซื้อ (ไม่บังคับ)</option></select><button type="button" class="btn btn-primary btn-small" onclick="submitPostComment(&quot;'+esc(id)+'&quot;)">ส่งความคิดเห็น</button></div></div>')+'</div></article>';
}
async function loadPublicPosts(){
 const box=document.getElementById("public-posts-feed");if(!box)return;
 try{
  const d=await api("/api/posts");
  box.innerHTML=d.posts?.length?d.posts.map(p=>postCardMarkup(p,false)).join(""):'<div class="empty">ยังไม่มีโพสต์จากร้านค้า</div>';
 }catch(error){box.innerHTML='<div class="empty">ไม่สามารถโหลดโพสต์ได้ในขณะนี้</div>'}
}
function sharePost(id){
 const link=location.origin+"/post/"+encodeURIComponent(id);
 copyPaymentValue(link,"ลิงก์โพสต์");
}
function openPostPage(id){
 postReturnUrl=location.pathname+location.search+location.hash;
 history.pushState({page:"post",params:{id}}, "", "/post/"+encodeURIComponent(id));
 render("post",{id});window.scrollTo({top:0,behavior:"smooth"});
}
function goBackFromPost(){
 if(postReturnUrl){
  postReturnUrl="";
  history.back();
  return;
 }
 go("home");
}
function scrollToPostComments(postId){
 const box=document.getElementById("post-comments-"+postId);
 if(!box)return;
 box.style.display="block";
 box.scrollIntoView({behavior:"smooth",block:"start"});
 if(state.user)loadOwnPostOrders(postId);
}
async function showPostPage(id){
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="post-page-topbar"><button type="button" aria-label="ย้อนกลับ" onclick="goBackFromPost()"><i class="fa-solid fa-arrow-left"></i></button><h1>โพสต์</h1></div><div id="single-post-content" style="max-width:760px;margin:0 auto"><div class="empty">กำลังโหลดโพสต์...</div></div></div></div>';
 const box=document.getElementById("single-post-content");if(!box)return;
 try{
  const d=await api("/api/posts/"+encodeURIComponent(id));
  box.innerHTML=postCardMarkup(d.post,false,true);
  await Promise.all([loadPostComments(id),loadOwnPostOrders(id)]);
 }catch(error){box.innerHTML='<div class="empty">ไม่พบโพสต์นี้ หรือโพสต์ถูกจัดเก็บแล้ว</div>'}
}
async function togglePostComments(postId){
 const box=document.getElementById("post-comments-"+postId);if(!box)return;
 const opening=box.style.display==="none"||!box.style.display;
 box.style.display=opening?"block":"none";
 if(opening){await loadPostComments(postId);await loadOwnPostOrders(postId)}
}
async function loadOwnPostOrders(postId){
 const select=document.getElementById("post-comment-order-"+postId);if(!select||select.dataset.loaded==="1"||!state.user)return;
 try{
  const d=await api("/api/posts/my-orders");
  select.innerHTML='<option value="">แนบคำสั่งซื้อ (ไม่บังคับ)</option>'+(d.orders||[]).map(o=>'<option value="'+esc(o.id)+'">'+esc(o.order_no)+' · '+esc(o.game_name_snapshot)+' · '+esc(o.package_name_snapshot)+'</option>').join("");
  select.dataset.loaded="1";
 }catch{}
}
function postCommentMarkup(comment,postId,childrenByParent,depth=0){
 const id=String(comment.id),children=childrenByParent[id]||[];
 const order=comment.order?'<div class="post-order-private"><strong><i class="fa-solid fa-lock"></i> คำสั่งซื้อส่วนตัว (เฉพาะผู้มีสิทธิ์)</strong><div>'+esc(comment.order.order_no)+' · '+esc(comment.order.game_name)+' · '+esc(comment.order.package_name)+'</div><button class="btn btn-outline btn-small" style="margin-top:6px" onclick="openLinkedPostOrder(&quot;'+esc(comment.order.id)+'&quot;)">เปิดดูคำสั่งซื้อ</button></div>':'';
 return '<div class="post-comment">'+postAvatar(comment.avatar_url,comment.username)+'<div class="post-comment-body"><strong>'+esc(comment.username||"สมาชิก")+'</strong><span class="post-meta">'+postDate(comment.created_at)+'</span>'+(comment.content?'<p>'+esc(comment.content).replace(/\n/g,"<br>")+'</p>':'')+(comment.image_url?'<img class="post-comment-image" src="'+esc(comment.image_url)+'" alt="รูปภาพความคิดเห็น">':'')+postReactionSummary(comment.reaction_counts)+order+'<div class="post-comment-tools">'+postReactionAction("comment",id,postId,comment.viewer_reaction)+'<button onclick="openPostReplyComposer(&quot;'+esc(postId)+'&quot;,&quot;'+esc(id)+'&quot;)">ตอบกลับ</button></div></div></div>'+(children.length?'<div class="post-reply-list">'+children.map(c=>postCommentMarkup(c,postId,childrenByParent,depth+1)).join("")+'</div>':'');
}
async function loadPostComments(postId){
 const box=document.getElementById("post-comments-list-"+postId);if(!box)return;
 try{
  const d=await api("/api/posts/"+encodeURIComponent(postId)+"/comments");
  const byParent={};for(const c of d.comments||[]){const key=c.parent_id||"";(byParent[key]||(byParent[key]=[])).push(c)}
  const roots=byParent[""]||[];
  box.innerHTML=roots.length?roots.map(c=>postCommentMarkup(c,postId,byParent)).join(""):'<div class="empty" style="padding:16px">ยังไม่มีความคิดเห็น เป็นคนแรกที่แสดงความคิดเห็นได้เลย</div>';
 }catch(error){box.innerHTML='<div class="help">ไม่สามารถโหลดความคิดเห็นได้</div>'}
}
async function submitPostComment(postId,parentId=""){
 const suffix=parentId||postId;
 const textArea=document.getElementById("post-comment-text-"+suffix),fileInput=document.getElementById("post-comment-file-"+suffix),orderSelect=document.getElementById("post-comment-order-"+suffix);
 const content=textArea?.value||"",file=fileInput?.files?.[0],orderId=orderSelect?.value||"";
 if(!content.trim()&&!file&&!orderId){notify("กรุณาพิมพ์ข้อความ เพิ่มรูป หรือเลือกคำสั่งซื้อ");return}
 try{
  let image_url="";
  if(file){const form=new FormData();form.append("file",file);const uploaded=await api("/api/posts/upload",{method:"POST",body:form});image_url=uploaded.url}
  await api("/api/posts/"+encodeURIComponent(postId)+"/comments",{method:"POST",body:JSON.stringify({content,image_url,order_id:orderId,parent_id:parentId})});
  if(textArea)textArea.value="";if(fileInput)fileInput.value="";if(orderSelect)orderSelect.value="";
  if(parentId)closeModal();
  await loadPostComments(postId);
  notify("ส่งความคิดเห็นแล้ว");
 }catch(error){notify(error.message||"ส่งความคิดเห็นไม่สำเร็จ")}
}
async function openPostReplyComposer(postId,parentId){
 if(!state.user){notify("กรุณาเข้าสู่ระบบก่อนตอบกลับ");go("signin");return}
 let orders=[];
 try{orders=(await api("/api/posts/my-orders")).orders||[]}catch{}
 showModal('<h2>ตอบกลับความคิดเห็น</h2><p class="modal-desc">เขียนข้อความ ตอบกลับพร้อมรูปภาพ หรือแนบคำสั่งซื้อของคุณแบบส่วนตัว</p><div class="post-composer"><textarea id="post-comment-text-'+esc(parentId)+'" maxlength="3000" placeholder="เขียนคำตอบ..."></textarea><label class="btn btn-outline btn-small"><i class="fa-regular fa-image"></i> เพิ่มรูปภาพ<input id="post-comment-file-'+esc(parentId)+'" type="file" accept="image/jpeg,image/png,image/webp" hidden></label><select id="post-comment-order-'+esc(parentId)+'"><option value="">แนบคำสั่งซื้อ (ไม่บังคับ)</option>'+orders.map(o=>'<option value="'+esc(o.id)+'">'+esc(o.order_no)+' · '+esc(o.game_name_snapshot)+' · '+esc(o.package_name_snapshot)+'</option>').join("")+'</select><button class="btn btn-primary" onclick="submitPostComment(&quot;'+esc(postId)+'&quot;,&quot;'+esc(parentId)+'&quot;)">ส่งคำตอบ</button></div>');
}
async function openLinkedPostOrder(orderId){
 try{
  const d=await api("/api/admin/posts/orders/"+encodeURIComponent(orderId)),o=d.order;
  showModal('<h2>คำสั่งซื้อ '+esc(o.order_no)+'</h2><p class="modal-desc">'+esc(o.username||"สมาชิก")+'</p><div class="panel-card"><strong>'+esc(o.game_name_snapshot)+' · '+esc(o.package_name_snapshot)+'</strong><p>ยอดรวม: '+money(o.total_satang)+'</p><p>การชำระเงิน: '+esc(statusText(o.payment_status))+'</p><p>สถานะออเดอร์: '+esc(statusText(o.order_status))+'</p><p>การเติม: '+esc(statusText(o.fulfillment_status))+'</p><p class="help">'+postDate(o.created_at)+'</p></div><button class="btn btn-primary" style="width:100%;margin-top:12px" onclick="closeModal()">ปิด</button>');
 }catch(error){notify(error.message||"เปิดคำสั่งซื้อไม่สำเร็จ")}
}
async function loadAdminPosts(){
 const box=document.getElementById("admin-posts-list");if(!box)return;
 try{
  const d=await api("/api/admin/posts");
  box.innerHTML=(d.posts||[]).length?(d.posts||[]).map(p=>{
   const preview=(p.images||[]).slice(0,4).map(x=>'<img src="'+esc(x.url||x.image_url)+'" alt="">').join("");
   return '<div class="post-admin-row"><div><strong>'+esc((p.content||"โพสต์รูปภาพ").slice(0,150))+'</strong><div class="help">'+postDate(p.created_at)+' · '+Number(p.comments_count||0)+' คอมเมนต์ '+(p.is_pinned?' · ปักหมุด':'')+(p.is_archived?' · จัดเก็บ':'')+'</div><div class="post-admin-preview-images">'+preview+'</div></div><button class="btn btn-outline btn-small" onclick="openAdminPostComments(&quot;'+esc(p.id)+'&quot;)"><i class="fa-regular fa-comment"></i> '+Number(p.comments_count||0)+'</button><button type="button" class="post-menu-button" aria-label="เมนูโพสต์" onclick="showAdminPostMenu(&quot;'+esc(p.id)+'&quot;,'+(!!p.is_pinned)+','+(!!p.is_archived)+')">⋯</button></div>';
  }).join(""):'<div class="empty">ยังไม่มีโพสต์ กด “สร้างโพสต์” เพื่อเริ่มต้น</div>';
 }catch(error){box.innerHTML='<div class="notice-box">'+esc(error.message||"ไม่สามารถโหลดโพสต์ได้")+'</div>'}
}
function showAdminPostMenu(id,isPinned,isArchived){
 const actions=[];
 if(canAdmin("posts.manage"))actions.push('<button class="btn btn-outline" onclick="postEditor(&quot;'+esc(id)+'&quot;)"><i class="fa-solid fa-pen"></i> แก้ไขโพสต์</button>');
 if(canAdmin("posts.manage"))actions.push('<button class="btn btn-outline" onclick="changeAdminPostStatus(&quot;'+esc(id)+'&quot;,&quot;'+(isPinned?'unpin':'pin')+'&quot;)"><i class="fa-solid fa-thumbtack"></i> '+(isPinned?'ยกเลิกปักหมุด':'ปักหมุด')+'</button>');
 if(canAdmin("posts.manage"))actions.push('<button class="btn btn-outline" onclick="changeAdminPostStatus(&quot;'+esc(id)+'&quot;,&quot;'+(isArchived?'restore':'archive')+'&quot;)"><i class="fa-solid fa-box-archive"></i> '+(isArchived?'นำกลับมาเผยแพร่':'จัดเก็บ')+'</button>');
 if(canAdmin("posts.view"))actions.push('<button class="btn btn-outline" onclick="openAdminPostComments(&quot;'+esc(id)+'&quot;)"><i class="fa-regular fa-comments"></i> ดูความคิดเห็น</button>');
 if(canAdmin("posts.manage"))actions.push('<button class="btn btn-danger" onclick="confirmDeleteAdminPost(&quot;'+esc(id)+'&quot;)"><i class="fa-solid fa-trash"></i> ลบโพสต์</button>');
 showModal('<h2>จัดการโพสต์</h2><p class="modal-desc">เลือกการทำงานกับโพสต์นี้</p><div style="display:grid;gap:8px">'+(actions.join("")||'<div class="empty">คุณมีสิทธิ์ดูโพสต์เท่านั้น</div>')+'</div>');
}
async function changeAdminPostStatus(id,action){
 try{await api("/api/admin/posts/"+encodeURIComponent(id)+"/status",{method:"PATCH",body:JSON.stringify({action})});closeModal();await loadAdminPosts();await loadPublicPosts();notify("อัปเดตโพสต์แล้ว")}
 catch(error){notify(error.message||"อัปเดตโพสต์ไม่สำเร็จ")}
}
function confirmDeleteAdminPost(id){
 showModal('<h2>ยืนยันลบโพสต์</h2><p class="modal-desc">โพสต์ รูปภาพ ความคิดเห็น และรีแอ็กชันของโพสต์นี้จะถูกลบถาวร</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn btn-outline" onclick="closeModal()">ยกเลิก</button><button class="btn btn-danger" onclick="deleteAdminPost(&quot;'+esc(id)+'&quot;)">ยืนยันลบ</button></div>');
}
async function deleteAdminPost(id){
 try{await api("/api/admin/posts/"+encodeURIComponent(id),{method:"DELETE"});closeModal();await loadAdminPosts();await loadPublicPosts();notify("ลบโพสต์แล้ว")}
 catch(error){notify(error.message||"ลบโพสต์ไม่สำเร็จ")}
}
async function openAdminPostComments(id){
 try{
  const d=await api("/api/admin/posts/"+encodeURIComponent(id)+"/comments");
  const html=(d.comments||[]).map(c=>'<div class="post-comment">'+postAvatar(c.avatar_url,c.username)+'<div class="post-comment-body"><strong>'+esc(c.username||"สมาชิก")+'</strong><span class="post-meta">'+postDate(c.created_at)+'</span>'+(c.content?'<p>'+esc(c.content).replace(/\n/g,"<br>")+'</p>':'')+(c.image_url?'<img class="post-comment-image" src="'+esc(c.image_url)+'" alt="">':'')+(c.order?'<div class="post-order-private"><strong><i class="fa-solid fa-lock"></i> คำสั่งซื้อส่วนตัวที่แนบ</strong><div>'+esc(c.order.order_no)+' · '+esc(c.order.game_name)+' · '+esc(c.order.package_name)+'</div><button class="btn btn-outline btn-small" style="margin-top:7px" onclick="openLinkedPostOrder(&quot;'+esc(c.order.id)+'&quot;)">เปิดดูคำสั่งซื้อ</button></div>':'')+'<div class="post-comment-tools">'+(canAdmin("posts.moderate")?'<button onclick="deleteAdminPostComment(&quot;'+esc(id)+'&quot;,&quot;'+esc(c.id)+'&quot;)">ลบความคิดเห็น</button>':'')+'</div></div></div>').join("");
  showModal('<h2>ความคิดเห็นในโพสต์</h2><p class="modal-desc">ข้อมูลคำสั่งซื้อส่วนตัวจะแสดงเฉพาะเจ้าของร้านหรือแอดมินที่ได้รับสิทธิ์</p>'+(html||'<div class="empty">ยังไม่มีความคิดเห็น</div>'));
 }catch(error){notify(error.message||"โหลดความคิดเห็นไม่สำเร็จ")}
}
async function deleteAdminPostComment(postId,commentId){
 if(!canAdmin("posts.moderate")){notify("คุณไม่มีสิทธิ์ลบความคิดเห็น");return}
 try{await api("/api/admin/posts/"+encodeURIComponent(postId)+"/comments/"+encodeURIComponent(commentId),{method:"DELETE"});await openAdminPostComments(postId);await loadAdminPosts();notify("ลบความคิดเห็นแล้ว")}
 catch(error){notify(error.message||"ลบความคิดเห็นไม่สำเร็จ")}
}
let postEditorInitialSignature="";
function postEditorSignature(){
 if(!postEditorState)return "";
 const content=document.getElementById("post-editor-content")?.value??postEditorState.content;
 const images=postEditorState.images.map(x=>x.existing?x.url:"new:"+x.file.name+":"+x.file.size);
 return JSON.stringify({content,images});
}
function updatePostEditorDirty(){
 if(!postEditorState)return;
 const save=document.getElementById("post-save-btn"),content=document.getElementById("post-editor-content")?.value||"";
 const images=postEditorState.images.map(x=>x.existing?x.url:"new:"+x.file.name+":"+x.file.size);
 const initial=JSON.stringify({content:postEditorState.initialContent,images:postEditorState.initialImages});
 const dirty=JSON.stringify({content,images})!==initial;
 if(save){save.disabled=!dirty;save.style.background=dirty?"#4b4650":"#e6e1e5";save.style.color=dirty?"#ffffff":"#a8a0a7"}
 const preview=document.getElementById("post-editor-preview");
 if(preview)preview.innerHTML='<div class="post-preview-card"><strong>พรีวิวโพสต์</strong><p>'+esc(content).replace(/\n/g,"<br>")+'</p><div class="post-image-grid '+(postEditorState.images.length===1?'single':'')+'">'+postEditorState.images.map(x=>'<img src="'+esc(x.existing?x.url:x.previewUrl)+'" alt="">').join("")+'</div></div>';
 const grid=document.getElementById("post-editor-images");
 if(grid)grid.innerHTML=postEditorState.images.map((x,index)=>'<div class="post-editor-image"><img src="'+esc(x.existing?x.url:x.previewUrl)+'" alt=""><button type="button" aria-label="ลบรูปภาพ" onclick="removePostEditorImage('+index+')"><i class="fa-solid fa-xmark"></i></button></div>').join("");
}
function removePostEditorImage(index){
 const entry=postEditorState?.images[index];if(entry&&!entry.existing)URL.revokeObjectURL(entry.previewUrl);
 postEditorState.images.splice(index,1);updatePostEditorDirty();
}
function addPostEditorImages(input){
 if(!postEditorState||!input.files?.length)return;
 const files=Array.from(input.files),available=Math.max(0,10-postEditorState.images.length);
 for(const file of files.slice(0,available)){
  if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024){notify("รองรับ JPG, PNG หรือ WEBP ขนาดไม่เกิน 5 MB");continue}
  postEditorState.images.push({existing:false,file,previewUrl:URL.createObjectURL(file)});
 }
 if(files.length>available)notify("โพสต์หนึ่งรายการเพิ่มรูปได้สูงสุด 10 รูป");
 input.value="";updatePostEditorDirty();
}
async function postEditor(id=""){
 let post=null;
 if(id){try{post=(await api("/api/admin/posts/"+encodeURIComponent(id))).post}catch(error){notify(error.message);return}}
 const images=(post?.images||[]).map(x=>({existing:true,url:x.image_url||x.url,key:x.object_key}));
 postEditorState={id:id||"",content:post?.content||"",initialContent:post?.content||"",images,initialImages:images.map(x=>x.url)};
 showModal('<h2>'+(id?'แก้ไขโพสต์':'สร้างโพสต์ใหม่')+'</h2><p class="modal-desc">เขียนข้อความและเพิ่มรูปภาพได้สูงสุด 10 รูป พร้อมดูตัวอย่างก่อนบันทึก</p><div class="field"><label>ข้อความโพสต์</label><textarea id="post-editor-content" maxlength="10000" rows="6" placeholder="เขียนข้อความโพสต์...">'+esc(postEditorState.content)+'</textarea></div><div class="field"><label>เพิ่มรูปภาพ</label><input type="file" accept="image/jpeg,image/png,image/webp" multiple onchange="addPostEditorImages(this)"><span class="help">JPG, PNG หรือ WEBP ไม่เกิน 5 MB ต่อรูป รวมไม่เกิน 10 รูป</span></div><div id="post-editor-images" class="post-editor-image-grid"></div><div id="post-editor-preview"></div><button id="post-save-btn" class="btn post-save-button" disabled onclick="savePostEditor()">'+(id?'บันทึกการแก้ไข':'เผยแพร่โพสต์')+'</button>');
 document.getElementById("post-editor-content").addEventListener("input",updatePostEditorDirty);
 updatePostEditorDirty();
}
async function savePostEditor(){
 if(!postEditorState)return;
 const button=document.getElementById("post-save-btn"),content=document.getElementById("post-editor-content")?.value||"";
 if(!postEditorState.images.length&&!content.trim()){notify("โพสต์ต้องมีข้อความหรือรูปภาพ");return}
 if(button){button.disabled=true;button.textContent="กำลังบันทึก..."}
 try{
  const urls=[];
  for(const image of postEditorState.images){
   if(image.existing)urls.push(image.url);
   else{const uploaded=await uploadImageFile(image.file);urls.push(uploaded.url)}
  }
  const path="/api/admin/posts"+(postEditorState.id?"/"+encodeURIComponent(postEditorState.id):"");
  await api(path,{method:postEditorState.id?"PUT":"POST",body:JSON.stringify({content,images:urls})});
  postEditorState.images.filter(x=>!x.existing).forEach(x=>URL.revokeObjectURL(x.previewUrl));
  postEditorState=null;closeModal();await loadAdminPosts();await loadPublicPosts();notify("บันทึกโพสต์แล้ว");
 }catch(error){notify(error.message||"บันทึกโพสต์ไม่สำเร็จ");if(button){button.disabled=false;button.textContent="ลองบันทึกอีกครั้ง"}}
}

async function render(page,params={}){updateNav();const invite=location.pathname.match(/^\/admin\/invite\/([A-Za-z0-9_-]{43})\/?$/);if(invite){signUp(invite[1]);showAccountRestriction();return}if(page==='notifications')notificationsPage();else if(page==='home')home();else if(page==='wheel')wheelPage();else if(page==='games')gamesPage();else if(page==='signin')signIn();else if(page==='signup')signUp();else if(page==='terms'||page==='privacy')legal(page);else if(page==='orders')orders();else if(page==='account')account();else if(page==='wallet')walletPage();else if(page==='agent')agentPage();else if(page==='admin')admin();else if(page==='announcements')announcementsPage();else if(page==='reviews')customerReviews();else if(page==='reviews-all')publicReviewsPage();else if(page==='messages')messagesPage(params);else if(page==='ban-appeal')banAppealPage();else if(page==='post'){const match=location.pathname.match(/^\/post\/([^/]+)\/?$/);showPostPage(params.id|| (match?decodeURIComponent(match[1]):''))}else home();showAccountRestriction()}


let facebookSdkPromise=null;
async function loadFacebookSdk(){
 if(window.FB&&state.facebookSdkReady)return window.FB;
 if(facebookSdkPromise)return facebookSdkPromise;
 const appId=String(state.config.facebook_app_id||"");
 if(!appId)throw new Error("Facebook Login ยังไม่ได้ตั้งค่า App ID");
 facebookSdkPromise=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(new Error("โหลดบริการ Facebook ไม่สำเร็จ กรุณารีเฟรชหน้า")),12000);
  window.fbAsyncInit=function(){
   try{
    FB.init({appId, cookie:true, xfbml:false, version:"v27.0"});
    state.facebookSdkReady=true;
    clearTimeout(timeout);
    resolve(FB);
   }catch(error){clearTimeout(timeout);reject(error)}
  };
  let script=document.getElementById("facebook-jssdk");
  if(!script){
   script=document.createElement("script");
   script.id="facebook-jssdk";
   script.async=true;
   script.defer=true;
   script.crossOrigin="anonymous";
   script.src="https://connect.facebook.net/en_US/sdk.js";
   script.onerror=()=>{clearTimeout(timeout);reject(new Error("ไม่สามารถโหลด Facebook Login ได้"))};
   document.head.appendChild(script);
  }else if(window.FB&&!state.facebookSdkReady)window.fbAsyncInit();
 });
 try{return await facebookSdkPromise}catch(error){facebookSdkPromise=null;throw error}
}
async function prepareFacebookLoginChallenge(){
 const consent=document.getElementById("google-consent"),button=document.getElementById("oauth-provider-facebook");
 if(!consent?.checked){state.facebookLoginState=null;if(button)button.disabled=true;return}
 if(state.facebookLoginState){if(button&&state.facebookSdkReady)button.disabled=false;return}
 if(state.facebookChallengePromise)return state.facebookChallengePromise;
 if(button)button.disabled=true;
 state.facebookChallengePromise=(async()=>{
  const data=await api("/api/auth/providers/facebook/js/challenge",{method:"POST",body:JSON.stringify({accept_terms:true})});
  state.facebookLoginState=data.state;
  if(button&&consent.checked&&state.facebookSdkReady)button.disabled=false;
  return true;
 })();
 try{return await state.facebookChallengePromise}
 catch(error){if(button){button.disabled=false;button.title=error.message}throw error}
 finally{state.facebookChallengePromise=null}
}
async function setupFacebookLogin(){
 const button=document.getElementById("oauth-provider-facebook"),consent=document.getElementById("google-consent");
 if(!button)return;
 button.disabled=true;
 try{
  await loadFacebookSdk();
  if(consent){
   consent.addEventListener("change",()=>{
    if(!consent.checked){state.facebookLoginState=null;button.disabled=true;button.title="กรุณายอมรับเงื่อนไขก่อนเข้าสู่ระบบ"}
    else{button.title="";prepareFacebookLoginChallenge().catch(error=>notify(error.message))}
   });
   if(consent.checked)await prepareFacebookLoginChallenge();
   else button.title="กรุณายอมรับเงื่อนไขก่อนเข้าสู่ระบบ";
  }
 }catch(error){button.disabled=false;button.title=error.message}
}

async function handleFacebookLoginResponse(response,challengeState,button){
 if(!response?.authResponse?.accessToken){
  if(button)button.disabled=false;
  return;
 }
 try{
  const result=await api("/api/auth/providers/facebook/js/complete",{method:"POST",body:JSON.stringify({state:challengeState,access_token:response.authResponse.accessToken,accept_terms:true})});
  location.assign(result.redirect_to||"/");
 }catch(error){
  notify(error.message);
  prepareFacebookLoginChallenge().catch(()=>{if(button)button.disabled=false});
 }
}

function startFacebookLogin(){
 const consent=document.getElementById("google-consent"),button=document.getElementById("oauth-provider-facebook");
 if(!consent?.checked){notify("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนดำเนินการ");return}
 if(!state.facebookSdkReady||!window.FB||!state.facebookLoginState){
  prepareFacebookLoginChallenge().catch(error=>notify(error.message));
  notify("ระบบกำลังเตรียมการเข้าสู่ระบบ Facebook กรุณากดอีกครั้งเมื่อพร้อม");
  return;
 }
 const challengeState=state.facebookLoginState;
 state.facebookLoginState=null;
 if(button)button.disabled=true;
 try{
  FB.login(function(response){
   handleFacebookLoginResponse(response,challengeState,button);
  },{scope:"public_profile,email",return_scopes:true});
 }catch(error){
  if(button)button.disabled=false;
  notify(error.message||"ไม่สามารถเปิดหน้าต่างเข้าสู่ระบบ Facebook ได้");
  prepareFacebookLoginChallenge().catch(()=>{});
 }
}

let deferredInstallPrompt=null,pwaInstallPlatform="android";
function isCREAMYUInstalled(){
 try{return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true}catch{return false}
}
function detectPwaInstallPlatform(){
 const ua=navigator.userAgent||"";
 if(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1))return "ios";
 return "android";
}
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();
 deferredInstallPrompt=event;
 if(document.getElementById("pwa-install-instructions")&&pwaInstallPlatform==="android")renderPwaInstallInstructions("android");
});
window.addEventListener("appinstalled",()=>{
 deferredInstallPrompt=null;
 if(document.getElementById("modal-root")?.classList.contains("install-guide-open"))closePwaInstallGuide();
 notify("ติดตั้ง CREAMYU บนมือถือเรียบร้อยแล้ว");
});
function setPwaInstallPlatform(platform){
 pwaInstallPlatform=platform==="ios"?"ios":"android";
 document.querySelectorAll(".install-guide-tab").forEach(button=>button.classList.toggle("active",button.dataset.platform===pwaInstallPlatform));
 renderPwaInstallInstructions(pwaInstallPlatform);
}
function renderPwaInstallInstructions(platform){
 pwaInstallPlatform=platform==="ios"?"ios":"android";
 const panel=document.getElementById("pwa-install-instructions");
 if(!panel)return;
 if(pwaInstallPlatform==="ios"){
  panel.innerHTML='<div class="install-guide-platform"><i class="fa-brands fa-apple"></i> iPhone / iPad · เพิ่มเป็นแอปบนหน้าจอโฮม</div><div class="install-guide-step"><span class="install-guide-number">1</span><div class="install-guide-step-copy"><strong>เปิดเว็บไซต์นี้ใน Safari</strong><br>การติดตั้งบน iPhone และ iPad ต้องเปิดผ่าน Safari ไม่ใช่เบราว์เซอร์ภายใน LINE หรือแอปอื่น</div></div><div class="install-guide-step"><span class="install-guide-number">2</span><div class="install-guide-step-copy">แตะปุ่ม <strong>แชร์ <i class="fa-solid fa-arrow-up-from-bracket"></i></strong> ที่แถบเครื่องมือของ Safari</div></div><div class="install-guide-step"><span class="install-guide-number">3</span><div class="install-guide-step-copy">เลื่อนรายการลง แล้วเลือก <strong>เพิ่มไปยังหน้าจอโฮม</strong></div></div><div class="install-guide-step"><span class="install-guide-number">4</span><div class="install-guide-step-copy">หากมีตัวเลือก <strong>เปิดเป็นแอปเว็บ</strong> ให้เปิดไว้ แล้วแตะ <strong>เพิ่ม</strong></div></div><div class="install-guide-note"><i class="fa-solid fa-circle-info"></i><span>เมื่อติดตั้งแล้ว ให้แตะไอคอน CREAMYU บนหน้าจอโฮมเพื่อเปิดใช้งานแบบแอป</span></div>';
  return;
 }
 const ready=!!deferredInstallPrompt;
 panel.innerHTML='<div class="install-guide-platform"><i class="fa-brands fa-android"></i> Android · ติดตั้ง CREAMYU แบบ PWA</div>'+(ready?'<div class="install-guide-step"><span class="install-guide-number">1</span><div class="install-guide-step-copy">แตะปุ่ม <strong>ติดตั้งแอป CREAMYU</strong> ด้านล่าง</div></div><div class="install-guide-step"><span class="install-guide-number">2</span><div class="install-guide-step-copy">เมื่อ Chrome แสดงหน้าต่างยืนยัน ให้แตะ <strong>ติดตั้ง</strong></div></div><div class="install-guide-step"><span class="install-guide-number">3</span><div class="install-guide-step-copy">รอให้ติดตั้งเสร็จ แล้วเปิด CREAMYU จากไอคอนบนหน้าจอแอปได้เลย</div></div><button type="button" class="btn btn-primary install-guide-install" onclick="installCREAMYU()"><i class="fa-solid fa-download"></i> ติดตั้งแอป CREAMYU</button>':'<div class="install-guide-step"><span class="install-guide-number">1</span><div class="install-guide-step-copy"><strong>เปิดเว็บไซต์นี้ด้วย Google Chrome</strong><br>หากเปิดจาก LINE หรือ Facebook ให้เลือกเปิดใน Chrome ก่อน</div></div><div class="install-guide-step"><span class="install-guide-number">2</span><div class="install-guide-step-copy">แตะเมนู <strong><i class="fa-solid fa-ellipsis-vertical"></i> จุดสามจุด</strong> มุมขวาบนของ Chrome</div></div><div class="install-guide-step"><span class="install-guide-number">3</span><div class="install-guide-step-copy">เลือก <strong>ติดตั้งแอป</strong> หรือ <strong>เพิ่มลงในหน้าจอหลัก</strong></div></div><div class="install-guide-step"><span class="install-guide-number">4</span><div class="install-guide-step-copy">แตะ <strong>ติดตั้ง</strong> เพื่อเพิ่ม CREAMYU เป็นแอปบนอุปกรณ์</div></div>')+'<div class="install-guide-note"><i class="fa-solid fa-circle-info"></i><span>CREAMYU ใช้เทคโนโลยี PWA เมื่อติดตั้งแล้วจะเปิดเป็นหน้าต่างแอปแยกจาก Chrome</span></div>';
}
function showPwaInstallGuide(force=false){
 if(isCREAMYUInstalled())return;
 if(!force){
  try{const dismissedAt=Number(localStorage.getItem("creamyu_install_guide_dismissed_at")||0);if(dismissedAt&&Date.now()-dismissedAt<7*24*60*60*1000)return}catch{}
 }
 pwaInstallPlatform=detectPwaInstallPlatform();
 const html='<div class="install-guide"><div class="install-guide-heading"><h2>ติดตั้ง CREAMYU บนมือถือ</h2><p>เพิ่มไว้บนหน้าจอ เพื่อเปิดร้านได้สะดวกเหมือนแอป</p></div><div class="install-guide-tabs"><button type="button" class="install-guide-tab" data-platform="android" onclick="setPwaInstallPlatform(&quot;android&quot;)"><i class="fa-brands fa-android"></i> Android</button><button type="button" class="install-guide-tab" data-platform="ios" onclick="setPwaInstallPlatform(&quot;ios&quot;)"><i class="fa-brands fa-apple"></i> iPhone / iPad</button></div><div id="pwa-install-instructions" class="install-guide-panel"></div><p class="install-guide-foot">ติดตั้งฟรี · ใช้งานผ่านเว็บไซต์ CREAMYU ได้เหมือนเดิม</p><button type="button" class="btn btn-plain" style="display:flex;width:100%;justify-content:center;margin-top:5px" onclick="closePwaInstallGuide()">ไว้ภายหลังก่อน</button></div>';
 showModal(html);
 const root=document.getElementById("modal-root"),modal=root.querySelector(".modal"),closeButton=root.querySelector(".modal-close");
 root.classList.add("install-guide-open");
 if(modal)modal.classList.add("install-guide-modal");
 if(closeButton)closeButton.onclick=closePwaInstallGuide;
 setPwaInstallPlatform(pwaInstallPlatform);
}
function closePwaInstallGuide(){
 try{localStorage.setItem("creamyu_install_guide_dismissed_at",String(Date.now()))}catch{}
 const root=document.getElementById("modal-root");
 if(root?.classList.contains("install-guide-open"))closeModal();
}
function schedulePwaInstallGuide(){
 setTimeout(function attemptPwaInstallGuide(){
  if(isCREAMYUInstalled())return;
  const modalRoot=document.getElementById("modal-root");
  if(document.getElementById("cookie-consent-overlay")||modalRoot?.classList.contains("show")){
   setTimeout(attemptPwaInstallGuide,1000);
   return;
  }
  showPwaInstallGuide(false);
 },1800);
}
async function installCREAMYU(){
 if(isCREAMYUInstalled()){closePwaInstallGuide();notify("CREAMYU ติดตั้งบนอุปกรณ์นี้แล้ว");return;}
 if(!deferredInstallPrompt){setPwaInstallPlatform("android");notify("เปิดเว็บไซต์ด้วย Google Chrome แล้วเลือกเมนู ติดตั้งแอป หรือ เพิ่มลงในหน้าจอหลัก");return;}
 const promptEvent=deferredInstallPrompt;
 deferredInstallPrompt=null;
 try{
  await promptEvent.prompt();
  const choice=await promptEvent.userChoice;
  if(choice&&choice.outcome==="accepted"){closePwaInstallGuide();notify("กำลังติดตั้ง CREAMYU แบบ PWA")}
  else{notify("คุณสามารถติดตั้ง CREAMYU ภายหลังได้จากเมนู Chrome");renderPwaInstallInstructions("android")}
 }catch(error){notify("ไม่สามารถเปิดหน้าต่างติดตั้งอัตโนมัติได้ กรุณาใช้เมนู Chrome ตามขั้นตอนด้านบน");renderPwaInstallInstructions("android")}
}
function base64UrlToBytes(value){const padded=value.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-value.length%4)%4);return Uint8Array.from(atob(padded),c=>c.charCodeAt(0));}
async function syncExistingPushSubscription(){
 try{if(!("serviceWorker" in navigator)||!("PushManager" in window))return;const reg=await navigator.serviceWorker.getRegistration("/");if(!reg)return;const sub=await reg.pushManager.getSubscription();if(sub)await api("/api/push/subscribe",{method:"POST",body:JSON.stringify(sub.toJSON())});}
 catch(error){console.warn("CREAMYU push sync unavailable",error);}
}
async function subscribeCREAMYUPush(reg){
 const info=await api("/api/push/public-key"),existing=await reg.pushManager.getSubscription();
 const sub=existing||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:base64UrlToBytes(info.public_key)});
 await api("/api/push/subscribe",{method:"POST",body:JSON.stringify(sub.toJSON())});
 return true;
}
async function enableCREAMYUNotifications(){
 if(!("Notification" in window)||!("serviceWorker" in navigator)){notify("อุปกรณ์หรือเบราว์เซอร์นี้ไม่รองรับ Web Push");return;}
 try{
  let permission=Notification.permission;if(permission==="default")permission=await Notification.requestPermission();
  if(permission!=="granted"){notify(permission==="denied"?"การแจ้งเตือนถูกปิดไว้ กรุณาเปิดสิทธิ์แจ้งเตือน CREAMYU ในการตั้งค่าเบราว์เซอร์":"ยังไม่ได้อนุญาตการแจ้งเตือน");return;}
  const reg=await navigator.serviceWorker.register("/sw.js",{scope:"/"});await subscribeCREAMYUPush(reg);
  localStorage.setItem("creamyu_push_prompted","1");notify("เปิดรับการแจ้งเตือนจาก CREAMYU แล้ว");
 }catch(error){notify(error.message||"ไม่สามารถเปิดการแจ้งเตือนได้ กรุณาลองอีกครั้ง");}
}
async function setupPwaNotifications(){
 if(!("serviceWorker" in navigator))return;
 try{
  const reg=await navigator.serviceWorker.register("/sw.js",{scope:"/"});
  if(!("Notification" in window)||!("PushManager" in window))return;
  if(Notification.permission==="default"&&!localStorage.getItem("creamyu_push_prompted")){
   try{const permission=await Notification.requestPermission();localStorage.setItem("creamyu_push_prompted","1");if(permission==="granted")await subscribeCREAMYUPush(reg);}
   catch(error){console.warn("CREAMYU permission prompt deferred",error);}
  }else if(Notification.permission==="granted")await subscribeCREAMYUPush(reg);
 }catch(error){console.warn("CREAMYU PWA setup unavailable",error);}
}
async function notificationsPage(){
 if(!state.user){app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><h1>การแจ้งเตือน</h1><p class="section-sub">เข้าสู่ระบบเพื่อดูประวัติการแจ้งเตือนของคุณ</p><button class="btn btn-primary" onclick="go(&quot;signin&quot;)">เข้าสู่ระบบ</button><button class="btn btn-soft" onclick="enableCREAMYUNotifications()">เปิดรับ Web Push</button></div></div></div>';return;}
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><div class="panel-head"><div><h1>การแจ้งเตือน</h1><p class="section-sub">ข่าวสาร สถานะคำสั่งซื้อ และรายการสำคัญจาก CREAMYU</p></div><button class="btn btn-soft btn-small" onclick="enableCREAMYUNotifications()"><i class="fa-solid fa-bell"></i> เปิด Web Push</button></div><div id="member-notifications"><div class="empty">กำลังโหลดการแจ้งเตือน...</div></div></div></div></div>';
 try{
  const d=await api("/api/notifications"),box=document.getElementById("member-notifications");if(!box)return;
  box.innerHTML=d.notifications.length?d.notifications.map(n=>'<button class="announce-list-item" style="display:flex;gap:13px;width:100%;text-align:left;align-items:flex-start" onclick="openMemberNotification(&quot;'+esc(n.id)+'&quot;,&quot;'+esc(n.link_url||"/")+'&quot;)">'+(n.image_url?'<img src="'+esc(n.image_url)+'" alt="" style="width:76px;height:76px;object-fit:cover;border-radius:12px;flex:0 0 76px">':'<span class="brand-mark" style="width:48px;height:48px;flex:0 0 48px"><i class="fa-solid fa-bell"></i></span>')+'<span style="min-width:0;flex:1"><strong>'+esc(n.title)+'</strong><span style="display:block;color:#786f81;font-size:12px;line-height:1.6;margin-top:4px">'+esc(n.message)+'</span><span class="help" style="display:block;margin-top:7px">'+new Date(n.created_at+"Z").toLocaleString("th-TH")+(n.is_read?'':' · ใหม่')+'</span></span></button>').join(""):'<div class="empty">ยังไม่มีการแจ้งเตือน</div>';
 }catch(error){const box=document.getElementById("member-notifications");if(box)box.textContent=error.message||"ไม่สามารถโหลดการแจ้งเตือนได้";}
}
async function openMemberNotification(id,link){
 try{await api("/api/notifications/"+encodeURIComponent(id)+"/read",{method:"POST",body:"{}"});}catch{}
 const destination=String(link||"/").trim()||"/";
 if(/^https:\/\//i.test(destination)){location.href=destination;return}
 try{
  const target=new URL(destination,location.origin);
  if(target.origin===location.origin){location.href=target.pathname+target.search+target.hash;return}
 }catch{}
 go("home");
}


let restrictionCountdownTimer=null;
function removeRestrictionOverlay(){if(restrictionCountdownTimer){clearInterval(restrictionCountdownTimer);restrictionCountdownTimer=null;}document.getElementById('account-restriction-overlay')?.remove();}
function showAccountRestriction(){
 if(location.pathname==='/ban-appeal'){removeRestrictionOverlay();return;}
 const user=state.user;if(!user||!['suspended','banned'].includes(user.account_status)){removeRestrictionOverlay();return;}
 removeRestrictionOverlay();
 const banned=user.account_status==='banned',image=user.restriction_image_url?'<img src="'+esc(user.restriction_image_url)+'" alt="ภาพประกอบการแจ้งเตือน" style="display:block;width:100%;max-height:230px;object-fit:contain;border-radius:14px;margin:12px 0">':'';
 const overlay=document.createElement('div');overlay.id='account-restriction-overlay';overlay.className='account-restriction-overlay';
 overlay.innerHTML='<div class="restriction-card" role="dialog" aria-modal="true"><div class="restriction-symbol"><i class="fa-solid '+(banned?'fa-ban':'fa-hourglass-half')+'"></i></div><h2>'+(banned?'บัญชีของคุณโดนแบน':'บัญชีของคุณถูกระงับการใช้งาน')+'</h2><p class="restriction-copy">'+(banned?'บัญชีนี้ถูกระงับสิทธิ์การทำรายการระหว่างรอผลตรวจสอบคำร้อง':'บัญชีนี้ถูกระงับการทำรายการชั่วคราว')+'</p>'+image+'<div class="restriction-reason"><strong>เหตุผล</strong><div>'+esc(user.restriction_reason||'ไม่ได้ระบุเหตุผล')+'</div></div>'+(banned?'<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="go(&quot;ban-appeal&quot;)"><i class="fa-solid fa-life-ring"></i> ช่วยเหลือ / ยื่นคำร้องโต้แย้งปลดแบน</button>':'<div class="restriction-countdown"><span>เหลือเวลาอีก</span><strong id="restriction-countdown-value">กำลังคำนวณ...</strong><small>เมื่อครบกำหนด ระบบจะเปิดสิทธิ์ให้โดยอัตโนมัติ ไม่ต้องรีเฟรชหน้าเว็บ</small></div>')+'</div>';
 document.body.appendChild(overlay);
 if(!banned){const until=new Date(String(user.suspended_until||'').replace(' ','T')+'Z');const tick=async()=>{const remaining=until.getTime()-Date.now(),label=document.getElementById('restriction-countdown-value');if(label&&remaining>0){const seconds=Math.floor(remaining/1000),days=Math.floor(seconds/86400),hours=Math.floor(seconds%86400/3600),minutes=Math.floor(seconds%3600/60),secs=seconds%60;label.textContent=(days?days+' วัน ':'')+hours+' ชม. '+minutes+' นาที '+secs+' วินาที';return;}if(label)label.textContent='กำลังคืนสิทธิ์การใช้งาน...';if(restrictionCountdownTimer){clearInterval(restrictionCountdownTimer);restrictionCountdownTimer=null;}try{await refreshUser();if(state.user?.account_status==='suspended')restrictionCountdownTimer=setInterval(tick,2000)}catch{restrictionCountdownTimer=setInterval(tick,2000)}};tick();restrictionCountdownTimer=setInterval(tick,1000);}
}
async function banAppealPage(){
 if(!state.user||state.user.account_status!=='banned'){go('home');return;}
 app.innerHTML='<div class="page-shell"><div class="wrap"><div class="content-card"><div class="section-kicker">ACCOUNT SUPPORT</div><h1>คำร้องโต้แย้งปลดแบนบัญชี</h1><p class="section-sub">ตรวจสอบข้อมูลบัญชีและส่งคำชี้แจงให้แอดมินพิจารณา</p><div id="ban-appeal-content"><div class="empty">กำลังโหลดข้อมูลบัญชี...</div></div></div></div></div>';
 try{const d=await api('/api/account/ban-appeal'),p=d.profile,box=document.getElementById('ban-appeal-content');if(!box)return;const platformHtml=(p.platforms||[]).map(x=>'<div class="connected-provider-row"><strong>'+esc(x.provider)+'</strong><span>'+esc(x.display_name||x.username||'เชื่อมต่อแล้ว')+'</span></div>').join('')||'<div class="help">ไม่มีแพลตฟอร์มที่เชื่อมต่อ</div>';const identity='<div class="appeal-identity"><div class="field"><label>ชื่อผู้ใช้</label><input readonly value="'+esc(p.username)+'"></div><div class="field"><label>ชื่อบัญชี</label><input readonly value="'+esc(p.account_name)+'"></div><div class="field"><label>อีเมล</label><input readonly value="'+esc(p.email||'—')+'"></div><div class="field"><label>แพลตฟอร์มที่เชื่อมต่อ</label><div>'+platformHtml+'</div></div></div>';
  if(d.appeal){const status=d.appeal.status==='pending'?'กำลังรอแอดมินตรวจสอบ':d.appeal.status==='approved'?'คำร้องได้รับการอนุมัติ':'คำร้องไม่ได้รับการอนุมัติ';box.innerHTML=identity+'<div class="appeal-status"><strong>'+status+'</strong><p style="white-space:pre-wrap">'+esc(d.appeal.appeal_message)+'</p>'+(d.appeal.image_url?'<img src="'+esc(d.appeal.image_url)+'" alt="ภาพประกอบ" style="max-width:100%;max-height:250px;object-fit:contain;border-radius:12px">':'')+(d.appeal.admin_note?'<div class="notice-box" style="margin-top:12px">หมายเหตุแอดมิน: '+esc(d.appeal.admin_note)+'</div>':'')+'<p class="help">ส่งเมื่อ '+new Date(d.appeal.created_at+'Z').toLocaleString('th-TH')+'</p></div>';return;}
  if(d.has_submitted){box.innerHTML=identity+'<div class="appeal-status"><strong>คำร้องนี้ถูกนำออกจากรายการแล้ว</strong><p>บัญชีนี้เคยส่งคำร้องโต้แย้งไปแล้ว จึงไม่สามารถส่งคำร้องซ้ำได้ หากยังต้องการความช่วยเหลือ กรุณาติดต่อแอดมิน</p></div>';return;}
  box.innerHTML=identity+'<form id="ban-appeal-form"><div class="field"><label>อธิบายคำโต้แย้ง</label><textarea name="appeal_message" rows="6" minlength="20" maxlength="4000" required placeholder="อธิบายเหตุผลหรือข้อมูลที่ต้องการให้แอดมินตรวจสอบ (อย่างน้อย 20 ตัวอักษร)"></textarea></div><div class="field"><label>รูปภาพประกอบ</label><input type="file" name="image" accept="image/png,image/jpeg,image/webp"><span class="help">รองรับ JPG, PNG และ WEBP ขนาดไม่เกิน 5 MB</span></div><button class="btn btn-primary" type="submit"><i class="fa-solid fa-paper-plane"></i> ส่งคำร้องโต้แย้ง</button><p class="help">ส่งคำร้องได้เพียงครั้งเดียว กรุณาตรวจสอบข้อมูลก่อนส่ง</p></form>';document.getElementById('ban-appeal-form').addEventListener('submit',submitBanAppeal);
 }catch(error){const box=document.getElementById('ban-appeal-content');if(box)box.textContent=error.message||'ไม่สามารถโหลดข้อมูลคำร้องได้';}
}
async function submitBanAppeal(event){event.preventDefault();const form=event.currentTarget,button=form.querySelector('button[type="submit"]'),data=new FormData(form);if(String(data.get('appeal_message')||'').trim().length<20){notify('กรุณาอธิบายคำโต้แย้งอย่างน้อย 20 ตัวอักษร');return;}try{button.disabled=true;button.textContent='กำลังส่งคำร้อง...';await api('/api/account/ban-appeal',{method:'POST',body:data});notify('ส่งคำร้องแล้ว ไม่สามารถส่งซ้ำได้');await banAppealPage()}catch(error){button.disabled=false;button.innerHTML='<i class="fa-solid fa-paper-plane"></i> ส่งคำร้องโต้แย้ง';notify(error.message||'ส่งคำร้องไม่สำเร็จ')}}

init().catch(error=>{
 console.error("creamyu_init_failed",error&&error.message?error.message:"unknown");
 const root=document.getElementById('app');
 if(root&&root.textContent.includes('กำลังโหลด')){
  root.innerHTML='<div class="page-shell"><div class="wrap"><div class="empty"><i class="fa-solid fa-triangle-exclamation"></i><div>ไม่สามารถเปิดหน้านี้ได้ในขณะนี้</div><p class="help">กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง</p><button class="btn btn-primary" onclick="location.reload()"><i class="fa-solid fa-rotate"></i> ลองอีกครั้ง</button></div></div></div>';
 }
});
</script>
<script type="module">
import * as pdfjsLib from "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.mjs";
window.CREAMYU_PDFJS = pdfjsLib;
window.dispatchEvent(new Event("creamyu-pdfjs-ready"));
</script>
</body>
</html>`;
