// The simulator writes a changed time and date in English. While this program runs, the status bar shows them in Korean.
#import <Foundation/Foundation.h>
#import <objc/message.h>
#import <dlfcn.h>
int main(void) {
    dlopen("/System/Library/PrivateFrameworks/SystemStatus.framework/SystemStatus", RTLD_NOW);
    id publisher = [NSClassFromString(@"STStatusBarOverridesStatusDomainPublisher") new];
    id (^words)(NSString *) = ^id(NSString *text) { return ((id (*)(id, SEL, id))objc_msgSend)(NSClassFromString(@"STStatusBarDataStringEntry"), NSSelectorFromString(@"entryWithStringValue:"), text); };
    void (^change)(id) = ^(id data) {
        id own = [NSClassFromString(@"STMutableStatusBarData") new];
        ((void (*)(id, SEL, id))objc_msgSend)(own, NSSelectorFromString(@"setTimeEntry:"), words(@"오후 12:40"));
        ((void (*)(id, SEL, id))objc_msgSend)(own, NSSelectorFromString(@"setShortTimeEntry:"), words(@"12:40"));
        ((void (*)(id, SEL, id))objc_msgSend)(own, NSSelectorFromString(@"setDateEntry:"), words(@"12월 23일 수요일"));
        for (NSString *key in @[@"timeEntry", @"shortTimeEntry", @"dateEntry"]) ((void (*)(id, SEL, id, id))objc_msgSend)(data, NSSelectorFromString(@"setEntry:forKey:"), [own valueForKey:key], key);
    };
    ((void (*)(id, SEL, id))objc_msgSend)(publisher, NSSelectorFromString(@"updateDataWithBlock:"), change);
    NSLog(@"%@", [publisher valueForKey:@"data"]);
    CFRunLoopRun();
}
