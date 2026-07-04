package in.teja.events;

import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Consumer;

@Component
public class EventDispatcher {

    private final Map<Class<?>, Consumer<?>> handlers = new HashMap<>();

    public <T> void register(Class<T> type, Consumer<T> handler) {
        handlers.put(type, handler);
    }

    @SuppressWarnings("unchecked")
    public void dispatch(Object event) {

        if (event == null) return;

        Class<?> eventClass = event.getClass();

        for (Map.Entry<Class<?>, Consumer<?>> entry : handlers.entrySet()) {

            if (entry.getKey().isAssignableFrom(eventClass)) {
                ((Consumer<Object>) entry.getValue()).accept(event);
                return;
            }
        }
    }
}