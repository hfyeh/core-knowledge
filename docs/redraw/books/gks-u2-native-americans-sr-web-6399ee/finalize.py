"""Apply this book's reviewed artwork and contextual caption corrections once complete."""
import json,re
from pathlib import Path
HERE=Path(__file__).resolve().parent;ROOT=HERE.parents[3];p=HERE/'manifest.json';m=json.loads(p.read_text())
assert len(m['items'])==45 and all(i.get('visual_review',{}).get('status')=='pass' for i in m['items']), 'Artwork review is incomplete'
text=(HERE/'source/book-before.md').read_text()
for item in m['items']:
 assert text.count(']('+item['old_url']+')')==1,item['old_url']
 text=text.replace(']('+item['old_url']+')',']('+item['new_url']+')')
text=text.replace('幼兒園歷史與地理讀本：美洲原住民','幼兒園歷史與地理讀本：美洲原住民；封面為三地景觀的拼接示意')
text=text.replace('**作者**：蘿西・麥考密克（Rosie McCormick）','**作者**：蘿西・麥考密克（Rosie McCormick）\n\n> **閱讀與插圖說明**：本書以三組虛構人物介紹北美不同地區過去的生活。美洲原住民包括許多各有語言、歷史與文化的民族，今天仍持續生活與創造文化。插圖依正文重新設計，由 Gemini 網頁版繪製，未查看或使用原圖作參考；人物、聚落、雕刻與儀式場景均為教學示意，不作特定族群、家族圖紋或真實文物的複製與紀錄。')
text=text.replace('小野兔在長屋外劈柴','小野兔在長屋外整理柴火').replace('在長屋外劈柴','在長屋外整理柴火').replace('在自家長屋外的空地上劈柴','在自家長屋外的空地上整理柴火')
text=text.replace('父親與叔叔扛著白尾鹿、哥哥拎著野火雞滿載而歸。','家人帶著收穫返村；插圖以包裹與提籃呈現獵物，並未逐一畫出鹿與火雞。')
text=text.replace('查科峽谷遺址','查科峽谷遺址與奇瓦的簡化示意')
text=text.replace('冬夜圍繞營火講述古老傳奇','冬夜在家中爐火旁聽故事').replace('在溫暖的營火旁互相分享故事','在溫暖的家中爐火旁分享故事').replace('家中燃起的大營火','家中的爐火')
text=text.replace('在草地上歡快奔跑','在長出零星新草的高原上歡快奔跑').replace('在草地上追逐嬉戲','在長出零星新草的高原上追逐嬉戲')
text=text.replace('向雨神可可佩利表達感恩','春播後感謝雨水的故事示意').replace('播種結束後，古代普韋布洛人舉行歡慶儀式感恩雨神可可佩利。','故事中的家人於春播後相聚，盼望雨水滋潤田地；插圖不重現特定族群的神聖儀式。')
old='春播結束之後，古代普韋布洛人會舉行歡慶儀式，向帶來甘霖的雨神可可佩利（Kokopelli）表達由衷的感恩。古代普韋布洛人相信，可可佩利會吹奏一把具有魔力的笛子，悠揚的笛音能為田野喚來滋潤萬物的及時雨。'
new='在這個故事裡，春播結束之後，家人們相聚慶祝，盼望雨水滋潤田地。烏娜也聽過可可佩利（Kokopelli）吹笛的傳說。美國西南部的吹笛者形象具有多種文化意義，不宜一概解釋為所有古代普韋布洛人共同信奉的「雨神」；本書保留孩子把笛音、春風與雨水連在一起的故事想像。[^flute-player]'
assert old in text;text=text.replace(old,new)
text=text.replace('知識小百科：可可佩利的魔笛','故事聯想：春風與笛音').replace('雨神可可佩利吹笛岩畫','峽谷春風與木笛的聯想示意')
text=text.replace('守護農作物與繁星夜話','烏娜在田間守護作物').replace('烏娜在田間巡邏驅趕鳥雀，夜晚與藍分享冒險故事。','烏娜白天在田間看守作物，驅趕前來覓食的鳥雀與野兔。')
text=text.replace('象徵吉祥好運的神聖渡鴉','故事中的渡鴉造型船首').replace('渡鴉在傳統信仰中是吉祥與好運的象徵。','在這個故事裡，希爾基把渡鴉造型視為帶來好運的象徵；不同民族與家族對渡鴉有各自的故事與意義。')
text=text.replace('高聳矗立的古老圖騰柱','村落中的故事柱示意').replace('雕工精細的圖騰柱','說故事的木雕柱教學示意')
text=text.replace('在太平洋西北地區，美洲原住民會將家族的起源、歷代英雄傳奇與歷史大事，精細雕刻在一根根高聳的圖騰柱上世代傳頌。','太平洋西北地區部分原住民族的雕刻柱承載家族身分、故事與歷史。圖像及其使用方式與具體民族、家族有關。本書新圖只是協助理解「以雕刻說故事」的原創教學示意，不代表真實家族的圖紋。')
text=text.replace('說故事的木雕柱教學示意','木雕柱動物造型細節示意').replace('瑪瓦叔叔將盛滿天然礦物與植物顏料的木碗遞給希爾基一同上彩。','希爾基與叔叔一起為木雕上彩；顏料與圖紋均為教學示意。')
text=text.replace('全村籌備盛大的冬節慶典','全村籌備贈禮盛宴').replace('一場名為「冬節」（Potlatch，誇功宴／贈禮盛宴）的盛大集會','一場贈禮盛宴（Potlatch）')
text=text.replace('這場聚會是為了隆重展示','Potlatch 包含贈禮與見證重要事情，不能只理解成單一的冬季節慶。[^potlatch] 在這個故事裡，這場聚會是為了隆重展示')
text=text.replace('知識小百科：神聖的月亮面具','插圖說明：月亮主題木面具').replace('手工雕刻彩繪的木製月亮面具','月亮主題木面具的原創教學示意')
text=text.replace('這是一具手工精心雕刻與上彩的木製月亮面具。對部分美洲原住民文化而言，月亮是日夜守護這片大地與眾生靈的神聖保護者。','新圖以圓月、閉眼的臉與木材質感，示意故事提到的木製面具。這是重新設計的教學圖，並非特定民族的真實神聖面具；不同文化中的月亮故事與面具意義並不相同。')
text += '\n[^flute-player]: 吹笛者形象的多重意義可參考美國土地管理局：[Kokopelli’s Trail](https://www.blm.gov/visit/kokopellis-trail)。\n\n[^potlatch]: 贈禮與見證的意義依原住民族文化機構 U’mista Cultural Centre：[The History of the Potlatch Collection](https://www.umista.ca/pages/collection-history)。\n'
text=re.sub(r'(^!\[[^\n]+\]\([^\n]+\))[ \t]*\n(?=\*▲)',r'\1\n\n',text,flags=re.M)
for item in m['items']:
 assert item['old_url'] not in text
 pattern=r'!\[([^\]]*)\]\('+re.escape(item['new_url'])+r'\)'
 item['final_alt']=re.search(pattern,text).group(1)
(ROOT/m['book']).write_text(text)
m['status']='art_ready';p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
print('Replaced 45 image slots; contextual captions updated; HTML is built separately.')
