# AutoPrime Motors - Product Requirements Document

## 📋 Informações do Projeto

**Nome do Projeto:** AutoPrime Motors  
**Tipo:** Website de Concessionária de Veículos Premium  
**Data de Início:** 25 de Dezembro de 2025  
**Status Atual:** MVP Frontend Completo (com dados mockados)

---

## 🎯 Objetivo do Projeto

Criar um site moderno, profissional e responsivo para a concessionária AutoPrime Motors, especializada em veículos premium e de luxo, com foco em proporcionar uma experiência visual impactante e conversão de leads.

---

## 👥 Persona do Usuário

- **Idade:** 30-55 anos
- **Perfil:** Profissionais bem-sucedidos, empresários, executivos
- **Objetivo:** Comprar veículos premium/luxo com confiança
- **Necessidades:** 
  - Visualizar carros de alta qualidade
  - Informações claras sobre preços e especificações
  - Contato fácil com a concessionária
  - Experiência digital premium

---

## 🎨 Especificações de Design

### Paleta de Cores
- **Primária:** Preto (#000000)
- **Secundária:** Branco (#FFFFFF)
- **Destaque:** Vermelho (#DC2626)
- **Acentos:** Cinza claro (#F3F4F6)

### Estilo Visual
- Design moderno e minimalista
- Inspirado em concessionárias de luxo
- Animações suaves e transições elegantes
- Imagens grandes e impactantes
- Layout premium com muito espaço em branco

---

## ✅ Funcionalidades Implementadas (MVP Frontend)

### Data: 25/12/2025

#### 1. Hero Section com Slider Automático ✅
- **Descrição:** Carrossel automático full-screen com 5 carros
- **Características:**
  - Troca automática a cada 4 segundos
  - Transição suave entre slides
  - Botões de navegação (setas esquerda/direita)
  - Indicadores visuais (bolinhas)
  - Card semi-transparente no canto direito com:
    - Nome do carro
    - Ano e motor
    - Preço em destaque
    - Descrição breve
    - Botão "Ver Detalhes"
- **Implementação:** Embla Carousel React
- **Arquivo:** `/app/frontend/src/components/HeroSlider.jsx`

#### 2. Header Fixo ✅
- **Descrição:** Navegação principal responsiva
- **Características:**
  - Logo AutoPrime Motors
  - Menu de navegação (Início, Veículos, Sobre, Depoimentos, Contato)
  - Botão CTA com telefone
  - Menu mobile com hamburguer
  - Efeito de blur ao rolar a página
- **Arquivo:** `/app/frontend/src/components/Header.jsx`

#### 3. Seção Carros em Destaque ✅
- **Descrição:** Grid de 6 veículos premium
- **Características:**
  - Layout 3x2 (desktop) / responsivo (mobile)
  - Cards com imagens de alta qualidade
  - Badge com ano do veículo
  - Preço em destaque
  - Informações técnicas (km, motor, câmbio)
  - Botão "Ver Detalhes"
  - Efeito hover com zoom na imagem
- **Arquivo:** `/app/frontend/src/components/FeaturedCars.jsx`

#### 4. Seção Sobre a Empresa ✅
- **Descrição:** Apresentação da AutoPrime Motors
- **Características:**
  - Texto institucional
  - 3 valores da empresa (Qualidade, Confiança, Atendimento)
  - 4 estatísticas em destaque (15+ anos, 5000+ carros, 4.9 avaliação, 100% satisfação)
  - Layout 50/50 (texto + estatísticas)
- **Arquivo:** `/app/frontend/src/components/About.jsx`

#### 5. Seção Depoimentos ✅
- **Descrição:** Avaliações de clientes
- **Características:**
  - 3 depoimentos em grid
  - Estrelas de avaliação (5 estrelas)
  - Avatar do cliente
  - Nome e profissão
  - Fundo escuro com cards semi-transparentes
- **Arquivo:** `/app/frontend/src/components/Testimonials.jsx`

#### 6. Seção Contato ✅
- **Descrição:** Formulário e informações de contato
- **Características:**
  - Formulário de contato funcional (mock)
  - 4 cards com informações (telefone, email, endereço, horário)
  - Mapa do Google Maps integrado
  - Toast de confirmação ao enviar
- **Arquivo:** `/app/frontend/src/components/Contact.jsx`

#### 7. Footer ✅
- **Descrição:** Rodapé completo com informações
- **Características:**
  - Logo e descrição
  - Links para redes sociais (Facebook, Instagram, Twitter, WhatsApp)
  - Links rápidos
  - Informações de contato
  - Copyright
  - Links para políticas
- **Arquivo:** `/app/frontend/src/components/Footer.jsx`

---

## 📊 Dados Mockados

**Arquivo:** `/app/frontend/src/data/mock.js`

### Estrutura de Dados:

#### heroSlides (5 carros)
```javascript
{
  id, name, year, motor, price, description, image
}
```
- Toyota Corolla 2024
- Honda Civic 2023
- BMW 320i 2022
- Mercedes-Benz C200 2023
- Audi A4 2023

#### featuredCars (6 carros)
```javascript
{
  id, name, year, motor, price, mileage, transmission, image
}
```
- Ferrari 458 Italia, BMW M3, Porsche 911, Mercedes-Benz GLE, BMW Série 5, Chevrolet Corvette

#### testimonials (3 depoimentos)
```javascript
{
  id, name, role, text, rating, avatar
}
```

#### companyInfo (informações da empresa)
```javascript
{
  name, tagline, description, values[], stats[]
}
```

#### contactInfo (dados de contato)
```javascript
{
  phone, email, address, hours, social{}
}
```

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework:** React 19.0.0
- **Roteamento:** React Router DOM 7.5.1
- **UI Components:** Shadcn/UI (Radix UI)
- **Carousel:** Embla Carousel React 8.6.0
- **Ícones:** Lucide React 0.507.0
- **Estilização:** Tailwind CSS 3.4.17
- **Toasts:** Sonner 2.0.3
- **Formulários:** React Hook Form 7.56.2 + Zod 3.24.4

### Backend (Não Implementado)
- FastAPI
- MongoDB
- Motor (async driver)

---

## 🎯 Backlog Priorizado

### P0 - Prioridade Alta (Próxima Fase)

#### Backend Development
1. **API de Veículos**
   - GET `/api/vehicles` - Listar todos os veículos
   - GET `/api/vehicles/:id` - Detalhes de um veículo
   - GET `/api/vehicles/featured` - Veículos em destaque
   - POST `/api/vehicles` - Adicionar novo veículo (admin)

2. **API de Contato**
   - POST `/api/contact` - Enviar mensagem de contato
   - Integração com email (SendGrid ou similar)

3. **Banco de Dados**
   - Collection `vehicles` com schema completo
   - Collection `contacts` para armazenar mensagens
   - Collection `testimonials` para depoimentos

4. **Integração Frontend-Backend**
   - Remover dados mockados
   - Conectar componentes às APIs
   - Loading states e error handling

### P1 - Prioridade Média

1. **Página de Detalhes do Veículo**
   - Galeria de imagens
   - Especificações completas
   - Formulário de interesse

2. **Sistema de Busca e Filtros**
   - Filtro por marca
   - Filtro por faixa de preço
   - Filtro por ano
   - Ordenação (preço, ano, km)

3. **Sistema de Favoritos**
   - Salvar veículos favoritos (localStorage)
   - Página de favoritos

4. **Comparador de Veículos**
   - Selecionar até 3 veículos
   - Comparação lado a lado

### P2 - Prioridade Baixa

1. **Dashboard Admin**
   - Login administrativo
   - CRUD de veículos
   - Gerenciamento de mensagens

2. **Integração WhatsApp**
   - Botão flutuante de WhatsApp
   - Link direto com mensagem pré-formatada

3. **Blog/Notícias**
   - Artigos sobre carros
   - Dicas de manutenção

4. **SEO Avançado**
   - Meta tags dinâmicas
   - Schema markup para veículos
   - Sitemap

5. **Analytics**
   - Google Analytics
   - Pixel do Facebook
   - Rastreamento de conversões

---

## 📈 Melhorias de Conversão Sugeridas

### Imediatas
1. **Chat ao Vivo** - Implementar Tawk.to ou similar para atendimento em tempo real
2. **Pop-up de Oferta** - Modal com oferta especial após 30 segundos
3. **Botão WhatsApp Flutuante** - Facilitar contato direto

### Futuras
1. **Calculadora de Financiamento** - Simular parcelas
2. **Agendamento de Test Drive** - Calendário integrado
3. **Vídeos dos Veículos** - Tour 360° ou vídeos demonstrativos

---

## 📝 Próximas Tarefas

### Fase 2 - Backend (Próxima Sprint)
1. Criar modelos MongoDB para veículos
2. Implementar endpoints de API REST
3. Conectar frontend com backend
4. Remover mock.js e usar dados reais
5. Testar integração completa

### Fase 3 - Features Adicionais
1. Página de detalhes do veículo
2. Sistema de busca e filtros
3. Integração WhatsApp
4. Dashboard administrativo básico

---

## 🚀 Status Atual

✅ **MVP Frontend Completo**
- Site totalmente funcional com dados mockados
- Design premium e responsivo
- Slider automático funcionando
- Todas as seções implementadas
- Pronto para demonstração ao cliente

⏳ **Próximo Passo:** Desenvolvimento Backend e Integração

---

## 📸 Screenshots

Hero Slider: ✅ Funcional com 5 imagens alternando  
Featured Cars: ✅ Grid 3x2 com 6 veículos  
About Section: ✅ Valores e estatísticas  
Testimonials: ✅ 3 depoimentos com estrelas  
Contact Form: ✅ Formulário funcional (mock)  
Footer: ✅ Completo com redes sociais  

---

**Última Atualização:** 25 de Dezembro de 2025
