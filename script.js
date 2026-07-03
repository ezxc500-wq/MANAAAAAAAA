var admin = require("firebase-admin");

var serviceAccount = require("path/to/serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://mannnnaaa-7e81a-default-rtdb.firebaseio.com"
});
FirebaseApp.initializeApp(options);

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Objeto local para sabermos os valores atuais
let quantidades atuais = {
    hotdog: 0, salgados: 0, arrozdoce: 0, bolopote: 0, espetinhodoce: 0, caldinho: 0
};

// 1. ESCUTAR MUDANÇAS EM TEMPO REAL
// Sempre que alguém (você ou outra pessoa) mudar algo no banco de dados, esse trecho roda sozinho e atualiza a tela de todo mundo!
database.ref('vendas').on('value', (snapshot) => {
    const dados = snapshot.val();
    if (dados) {
        quantidadesAtuais = dados;
        // Atualiza os números na tela
        for (let item in dados) {
            if (document.getElementById(item)) {
                document.getElementById(item).innerText = dados[item];
            }
        }
    }
});

// 2. FUNÇÃO PARA ADICIONAR +1 (Salva direto na nuvem)
function adicionar(item) {
    const novaQuantidade = (quantidadesAtuais[item] || 0) + 1;
    
    // Atualiza apenas o item clicado lá no Firebase
    database.ref('vendas/' + item).set(novaQuantidade);
}

// 3. FUNÇÃO PARA ZERAR TUDO NA NUVEM
function zerarTudo() {
    const zerados = {
        hotdog: 0, salgados: 0, arrozdoce: 0, bolopote: 0, espetinhodoce: 0, caldinho: 0
    };
    database.ref('vendas').set(zerados);
}
