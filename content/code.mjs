// Standalone C++17 examples; each file has its own main.
export const cpp={
'object-oriented-programming':`#include <iostream>
#include <memory>
struct Shape {
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w, double h) : w(w), h(h) {}
    double area() const override { return w*h; }
};
int main() {
    std::unique_ptr<Shape> s = std::make_unique<Rectangle>(3,4);
    std::cout << s->area();
}`,
'solid-principles':`#include <iostream>
#include <stdexcept>
struct Payment {
    virtual bool charge(int cents) = 0;
    virtual ~Payment() = default;
};
struct FakePayment : Payment {
    bool charge(int cents) override { return cents > 0; }
};
class Checkout {
    Payment& payment; // dependency inversion
public:
    explicit Checkout(Payment& p) : payment(p) {}
    void buy(int cents) {
        if (!payment.charge(cents))
            throw std::runtime_error("Payment failed");
    }
};
int main(){ FakePayment p; Checkout c(p); c.buy(500); }`,
'uml-class-and-sequence-diagrams':`#include <iostream>
#include <vector>
struct LineItem { int sku, quantity, price; };
class Order {
    std::vector<LineItem> items; // composition: Order owns items
public:
    void add(LineItem i) { items.push_back(i); }
    int total() const {
        int sum=0;
        for (const auto& i: items) sum += i.quantity*i.price;
        return sum;
    }
};
int main(){ Order o; o.add({1,2,100}); std::cout<<o.total(); }`,
'composition-and-inheritance':`#include <iostream>
#include <memory>
struct Engine {
    virtual void start() = 0;
    virtual ~Engine() = default;
};
struct Electric : Engine {
    void start() override { std::cout << "Electric motor"; }
};
class Car {
    std::unique_ptr<Engine> engine;
public:
    explicit Car(std::unique_ptr<Engine> e):engine(std::move(e)){}
    void drive(){ engine->start(); }
};
int main(){ Car car(std::make_unique<Electric>()); car.drive(); }`,
'creational-design-patterns':`#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>
struct Sender {
    virtual void send() = 0;
    virtual ~Sender() = default;
};
struct Email : Sender { void send() override { std::cout<<"Email"; } };
struct Sms : Sender { void send() override { std::cout<<"SMS"; } };
std::unique_ptr<Sender> makeSender(bool email){
    if(email) return std::make_unique<Email>();
    return std::make_unique<Sms>();
}
struct Request { std::string url; int timeout; };
class Builder {
    Request r{"",1000};
public:
    Builder& url(std::string s){r.url=std::move(s);return *this;}
    Builder& timeout(int ms){r.timeout=ms;return *this;}
    Request build() const {
        if(r.url.empty() || r.timeout<=0) throw std::invalid_argument("Invalid request");
        return r;
    }
};
int main(){ auto s=makeSender(true);s->send();auto r=Builder().url("/orders").timeout(500).build(); }`,
'structural-design-patterns':`#include <iostream>
#include <memory>
struct Notifier {
    virtual void send() = 0;
    virtual ~Notifier() = default;
};
struct LegacySms { void transmit(){std::cout<<"SMS\\n";} };
struct SmsAdapter : Notifier {
    LegacySms legacy;
    void send() override { legacy.transmit(); }
};
class LoggingDecorator : public Notifier {
    std::unique_ptr<Notifier> inner;
public:
    explicit LoggingDecorator(std::unique_ptr<Notifier> n):inner(std::move(n)){}
    void send() override { std::cout<<"Sending\\n"; inner->send(); }
};
int main(){ LoggingDecorator n(std::make_unique<SmsAdapter>()); n.send(); }`,
'behavioral-design-patterns':`#include <iostream>
#include <functional>
#include <vector>
struct Strategy {
    virtual int price(int cents) const = 0;
    virtual ~Strategy() = default;
};
struct Student : Strategy {
    int price(int cents) const override {return cents*90/100;}
};
struct Checkout {
    const Strategy& strategy;
    int total(int cents) const {return strategy.price(cents);}
};
class Subject {
    std::vector<std::function<void(int)>> listeners;
public:
    void subscribe(std::function<void(int)> f){listeners.push_back(std::move(f));}
    void notify(int amount){for(auto& f:listeners)f(amount);}
};
int main(){ Student s; Checkout c{s}; Subject event;
    event.subscribe([](int n){std::cout<<n;});
    event.notify(c.total(1000));
}`
};
