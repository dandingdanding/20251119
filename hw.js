// 商品类
class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    // 增加库存
    addStock(amount) {
        this.stock += amount;
    }

    // 减少库存
    reduceStock(amount) {
        if (this.stock >= amount) {
            this.stock -= amount;
            return true;
        }
        return false;
    }

    // 获取商品信息
    getInfo() {
        return `${this.name} - 库存: ${this.stock}, 价格: ¥${this.price.toFixed(2)}`;
    }
}

// 售货机类
class SellingMachine {
    constructor() {
        this.products = [];
        this.initializeProducts();
    }

    // 初始化商品
    initializeProducts() {
        this.products = [
            new Product('可乐', 3.5, 10),
            new Product('矿泉水', 2.0, 15),
            new Product('薯片', 5.0, 8),
            new Product('巧克力', 4.5, 12),
            new Product('饼干', 3.0, 20)
        ];
    }

    // 列出所有商品
    listProducts() {
        console.log('=== 商品列表 ===');
        if (this.products.length === 0) {
            console.log('暂无商品');
            return;
        }
        
        this.products.forEach((product, index) => {
            console.log(`${index + 1}. ${product.getInfo()}`);
        });
        console.log('================');
    }

    // 补货
    restock(productName, amount) {
        const product = this.findProduct(productName);
        if (product) {
            product.addStock(amount);
            console.log(`✓ ${productName} 补货成功，新增 ${amount} 件，当前库存: ${product.stock}`);
            return true;
        } else {
            console.log(`✗ 未找到商品: ${productName}`);
            return false;
        }
    }

    // 销售商品
    sellProduct(productName, quantity, money) {
        const product = this.findProduct(productName);
        
        if (!product) {
            console.log(`✗ 未找到商品: ${productName}`);
            return false;
        }

        if (product.stock < quantity) {
            console.log(`✗ 库存不足！${productName} 当前库存: ${product.stock}，需要: ${quantity}`);
            return false;
        }

        const totalPrice = product.price * quantity;
        
        if (money < totalPrice) {
            console.log(`✗ 金额不足！需要: ¥${totalPrice.toFixed(2)}，支付: ¥${money.toFixed(2)}，还差: ¥${(totalPrice - money).toFixed(2)}`);
            return false;
        }

        // 扣除库存
        product.reduceStock(quantity);
        const change = money - totalPrice;
        
        console.log(`✓ 购买成功！`);
        console.log(`  商品: ${productName} × ${quantity}`);
        console.log(`  总价: ¥${totalPrice.toFixed(2)}`);
        console.log(`  支付: ¥${money.toFixed(2)}`);
        console.log(`  找零: ¥${change.toFixed(2)}`);
        console.log(`  ${productName} 剩余库存: ${product.stock}`);
        
        return true;
    }

    // 查找商品
    findProduct(productName) {
        return this.products.find(p => p.name === productName);
    }

    // 获取所有商品名称
    getProductNames() {
        return this.products.map(p => p.name);
    }
}

// 演示功能
function demo() {
    console.log('🏪 自动售货系统演示');
    console.log('=====================================');
    
    const machine = new SellingMachine();
    
    // 1. 显示初始商品列表
    console.log('\n📋 初始商品列表:');
    machine.listProducts();
    
    // 2. 演示购买 - 成功案例
    console.log('\n🛒 购买测试 - 成功案例:');
    machine.sellProduct('可乐', 2, 10.0);
    
    // 3. 演示购买 - 金额不足
    console.log('\n🛒 购买测试 - 金额不足:');
    machine.sellProduct('薯片', 1, 3.0);
    
    // 4. 演示购买 - 库存不足
    console.log('\n🛒 购买测试 - 库存不足:');
    machine.sellProduct('矿泉水', 20, 50.0);
    
    // 5. 演示购买 - 商品不存在
    console.log('\n🛒 购买测试 - 商品不存在:');
    machine.sellProduct('冰淇淋', 1, 5.0);
    
    // 6. 演示补货
    console.log('\n📦 补货测试:');
    machine.restock('可乐', 5);
    machine.restock('薯片', 10);
    
    // 7. 显示更新后的商品列表
    console.log('\n📋 更新后商品列表:');
    machine.listProducts();
}

// 如果直接运行此文件，执行演示
if (typeof window === 'undefined' && typeof module !== 'undefined') {
    demo();
}

// 导出类（用于模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Product,
        SellingMachine
    };
}