const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

Date.prototype.transferToText = function () {
    const result = `${this.getDate() < 10 ? "0" + this.getDate() : this.getDate()} ${months[this.getMonth()]} ${this.getFullYear()} `;

    return result;
};