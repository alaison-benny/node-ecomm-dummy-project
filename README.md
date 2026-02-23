# Deploying a Node Js Application on AWS EC2

### Testing the project locally

1. Clone this project
```
git clone https://github.com/verma-kunal/AWS-Session.git
```
2. Setup the following environment variables - `(.env)` file
```
DOMAIN= ""
PORT=3000
STATIC_DIR="./client"

PUBLISHABLE_KEY=""
SECRET_KEY=""
```
3. Initialise and start the project
```
npm install
npm run start
```

### Set up an AWS EC2 instance

1. Create an IAM user & login to your AWS Console
    - Access Type - Password
    - Permissions - Admin
2. Create an EC2 instance
    - Select an OS image - Ubuntu
    - Create a new key pair & download `.pem` file
    - Instance type - t2.micro
3. Connecting to the instance using ssh
```
ssh -i instance.pem ubunutu@<IP_ADDRESS>
```

### Configuring Ubuntu on remote VM

1. Updating the outdated packages and dependencies
```
sudo apt update
```
3. Install Git - [Guide by DigitalOcean](https://www.digitalocean.com/community/tutorials/how-to-install-git-on-ubuntu-22-04) 
4. Configure Node.js and `npm` - [Guide by DigitalOcean](https://www.digitalocean.com/community/tutorials/how-to-install-node-js-on-ubuntu-22-04)

### Deploying the project on AWS

1. Clone this project in the remote VM
```
git clone https://github.com/verma-kunal/AWS-Session.git
```
2. Setup the following environment variables - `(.env)` file
```
DOMAIN= ""
PORT=3000
STATIC_DIR="./client"

PUBLISHABLE_KEY=""
SECRET_KEY=""
```
> For this project, we'll have to set up an [Elastic IP Address](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html) for our EC2 & that would be our `DOMAIN`

3. Initialise and start the project
```
npm install
npm run start
```

> NOTE - We will have to edit the **inbound rules** in the security group of our EC2, in order to allow traffic from our particular port

### Project is deployed on AWS 🎉
# how to `.env` ഫയൽ സേവ് ചെയ്യേണ്ടത് നിങ്ങളുടെ പ്രോജക്റ്റിന്റെ **റൂട്ട് ഡയറക്ടറിയിലാണ് (Root Directory)**. അതായത്, `package.json`, `index.js` അല്ലെങ്കിൽ `app.js` എന്നീ ഫയലുകൾ ഇരിക്കുന്ന അതേ ഫോൾഡറിൽ തന്നെ വേണം `.env` ഫയലും വെക്കാൻ.

സാധാരണയായി ഒരു Ubuntu സെർവറിൽ ഇതിന്റെ പാത്ത് (Path) ഇങ്ങനെയായിരിക്കും:
`/home/ubuntu/your-repo-name/.env`

---

### ഡയറക്ടറി സ്ട്രക്ചർ (Directory Structure) എങ്ങനെയായിരിക്കണം?

നിങ്ങളുടെ പ്രോജക്റ്റ് ഫോൾഡറിനുള്ളിൽ ഫയലുകൾ താഴെ കാണുന്ന രീതിയിൽ ക്രമീകരിക്കണം:

```text
Node-JS-app-hosting-to-AWS/  (നിങ്ങളുടെ പ്രോജക്റ്റ് ഫോൾഡർ)
├── .env                    <-- ഇവിടെയാണ് ഫയൽ വരേണ്ടത്
├── index.js                (അല്ലെങ്കിൽ app.js - മെയിൻ ഫയൽ)
├── package.json
├── package-lock.json
├── node_modules/           (Dependencies ഫോൾഡർ)
└── client/                 (നിങ്ങളുടെ സ്റ്റാറ്റിക് ഫയലുകൾ)

```

---

### ഇത് എങ്ങനെയാണ് സെർവറിൽ ചെയ്യേണ്ടത്?

1. **പ്രോജക്റ്റ് ഫോൾഡറിലേക്ക് മാറുക:**
```bash
cd ~/Node-JS-app-hosting-to-AWS

```


2. **ഫയൽ നിർമ്മിക്കുക:**
`nano` എഡിറ്റർ ഉപയോഗിച്ച് ഫയൽ ക്രിയേറ്റ് ചെയ്യാം:
```bash
nano .env

```


3. **വിവരങ്ങൾ നൽകുക:**
തുറന്നുവരുന്ന വിൻഡോയിൽ നിങ്ങളുടെ കോഡ് (DOMAIN, PORT, Keys മുതലായവ) പേസ്റ്റ് ചെയ്യുക.
4. **സേവ് ചെയ്യുക:**
`Ctrl + O` അമർത്തി `Enter` അടിക്കുക. ശേഷം `Ctrl + X` അമർത്തി പുറത്തുകടക്കുക.

---

### പ്രധാനപ്പെട്ട കാര്യങ്ങൾ:

* **സുരക്ഷ (Security):** `.env` ഫയലിൽ പാസ്‌വേഡുകളും സീക്രട്ട് കീകളും ഉള്ളതിനാൽ, മറ്റാർക്കും ഇത് വായിക്കാൻ കഴിയാത്ത രീതിയിൽ പെർമിഷൻ മാറ്റുന്നത് നല്ലതാണ്:
```bash
chmod 600 .env

```


* **GitIgnore:** ഈ ഫയൽ ഒരിക്കലും GitHub-ലേക്ക് പുഷ് ചെയ്യരുത്. നിങ്ങളുടെ `.gitignore` ഫയലിൽ `.env` എന്ന് എഴുതിയിട്ടുണ്ടെന്ന് ഉറപ്പുവരുത്തുക.
  `````

### .env file ശ്രദ്ധിക്കേണ്ട കാര്യങ്ങൾ:

1. **വിലകൾ (Values) നൽകണം:** `PUBLISHABLE_KEY`, `SECRET_KEY`, `DOMAIN` എന്നിവയിൽ നിങ്ങളുടെ യഥാർത്ഥ വിവരങ്ങൾ നൽകണം. ഉദാഹരണത്തിന്, നിങ്ങൾ Stripe പോലുള്ള ഒരു സർവീസ് ആണ് ഉപയോഗിക്കുന്നതെങ്കിൽ, അവിടുന്ന് ലഭിക്കുന്ന API Keys ഇവിടെ നൽകണം. വാല്യൂസ് നൽകിയില്ലെങ്കിൽ ആപ്പിന് ഈ ഡാറ്റ ലഭിക്കില്ല.
2. **ശരിയായ ഫോർമാറ്റ്:**
* `DOMAIN`: നിങ്ങളുടെ വെബ്സൈറ്റ് അഡ്രസ്സ് (ഉദാ: `http://localhost:3000` അല്ലെങ്കിൽ `https://yourdomain.com`) ഇവിടെ നൽകുക.
* `PORT`: 3000 എന്നത് സാധാരണയായി ഉപയോഗിക്കുന്ന പോർട്ട് ആണ്. ഇത് മാറ്റേണ്ടതില്ല.
* `STATIC_DIR`: നിങ്ങളുടെ ക്ലയന്റ് ഫയലുകൾ (HTML/CSS) ഈ ഫോൾഡറിൽ തന്നെയാണെന്ന് ഉറപ്പുവരുത്തുക.


3. **Quotes (ഇരട്ടകോമ):** വാല്യൂസിന് ഇടയിൽ സ്പേസ് ഇല്ലെങ്കിൽ Quotes ആവശ്യമില്ല. എങ്കിലും നൽകുന്നത് തെറ്റല്ല.

---

### തിരുത്തിയെഴുതിയ ഫയൽ ഇതാ:

നിങ്ങളുടെ ഫയൽ താഴെ കാണുന്ന രീതിയിൽ പൂരിപ്പിക്കുക:

```env
DOMAIN="http://your-ec2-ip-or-domain"
PORT=3000
STATIC_DIR="./client"

# നിങ്ങളുടെ API Keys ഇവിടെ നൽകുക
PUBLISHABLE_KEY="pk_test_your_key_here"
SECRET_KEY="sk_test_your_key_here"

```

---

### ഇതും കൂടി ശ്രദ്ധിക്കുക:

* **സെക്യൂരിറ്റി:** ഈ `.env` ഫയൽ ഒരിക്കലും GitHub-ലേക്ക് അപ്‌ലോഡ് ചെയ്യരുത് (`.gitignore`-ൽ ചേർക്കുക).
* **EC2-ൽ സേവ് ചെയ്യാൻ:** നേരത്തെ പറഞ്ഞതുപോലെ `nano .env` എന്ന് ടൈപ്പ് ചെയ്ത് ഇത് പേസ്റ്റ് ചെയ്ത് സേവ് ചെയ്യുക.

**നിങ്ങൾ ഇത് Stripe പേയ്‌മെന്റിന് വേണ്ടിയാണോ ഉപയോഗിക്കുന്നത്? അതോ മറ്റൊരു സർവീസിന് വേണ്ടിയാണോ?** അറിയിച്ചാൽ കൂടുതൽ സഹായിക്കാം.
