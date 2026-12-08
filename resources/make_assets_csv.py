import csv,random,sys
random.seed(7)
M=[("Lenovo ThinkPad T14","laptop"),("Dell Latitude 7450","laptop"),("HP EliteBook 840","laptop"),("Apple MacBook Air 13","laptop"),("Dell U2723QE","monitor"),("LG 27UP850","monitor"),("Jabra Evolve2 65","headset"),("Poly Voyager Focus 2","headset")]
W=[16,10,13,11,16,12,11,11]
rows=[]
repair=set(random.sample(range(200),17)); blank={57,143}; messy=set(random.sample([i for i in range(200) if i not in blank],12))
for i in range(200):
    model,typ=random.choices(M,W)[0]
    s="HDP-%06d"%(100000+i*37)
    if i in blank: s=""
    elif i in messy: s=" "+s.lower()+" "
    rows.append([s,model,typ,"Repair" if i in repair else "In use"])
w=csv.writer(open(sys.argv[1],"w",newline="")); w.writerow(["Serial","Model","Type","Status"]); w.writerows(rows)
